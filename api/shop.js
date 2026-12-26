// واجهة المتجر العامة: الطلبات، الكوبونات، التقييمات
const db = require("./_db");
const A = require("./_auth");
const { CHANNELS, catalog, couponDiscount } = require("./_store");
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!db.has()) return res.status(503).json({ error: "no_db" });
  const a = String(req.query.a || "");
  const ip = A.ip(req);
  try {
    if (a === "order" && req.method === "POST") {
      if (!(await db.rate("order:" + ip, 8, 600))) return res.status(429).json({ error: "too_many" });
      const b = A.body(req);
      const { P, S } = await catalog(req);
      const c = b.customer || {};
      const phone = clean(c.phone, 20).replace(/[\s-]/g, "");
      if (!clean(c.name, 80) || !/^01[0125]\d{8}$/.test(phone) || !clean(c.gov, 40) || !clean(c.addr, 300)) return res.status(400).json({ error: "data" });
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 30).map((l) => {
        const p = P.find((x) => x.id === l.id); if (!p) return null;
        const qty = Math.max(1, Math.min(20, parseInt(l.qty, 10) || 1));
        return { id: p.id, name: p.name, code: p.code || "", image: p.image || "", color: clean(l.color, 40), size: clean(l.size, 40), age: clean(l.age, 20), qty, price: p.price == null ? null : p.price };
      }).filter(Boolean);
      if (!items.length) return res.status(400).json({ error: "empty" });
      const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0);
      const gov = (S.governorates || []).find((g) => g.name === clean(c.gov, 40));
      let shipping = gov && gov.fee != null && gov.fee !== "" ? Number(gov.fee) : null;
      let discount = 0, coupon = "";
      if (b.coupon) {
        const code = clean(b.coupon, 30).toUpperCase();
        const cp = await db.cmd("HGET", "coupons", code);
        const r = cp ? couponDiscount(JSON.parse(cp), sub) : { ok: false };
        if (r.ok) { discount = r.discount; coupon = code; if (r.freeShipping) shipping = 0; }
      }
      const num = await db.cmd("INCR", "order:seq");
      const id = String(1000 + num);
      const src = CHANNELS.includes(b.src) ? b.src : "website";
      const order = {
        id, created: Date.now(), status: "new", channel: src,
        customer: { name: clean(c.name, 80), phone, gov: clean(c.gov, 40), addr: clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) },
        items, sub, discount, coupon, shipping, total: sub - discount + (shipping || 0), hasAsk: items.some((l) => l.price == null),
        history: [{ at: Date.now(), status: "new", by: "العميلة" }]
      };
      await db.setJ("order:" + id, order);
      await db.cmd("ZADD", "orders", String(order.created), id);
      if (coupon) { const cp = JSON.parse(await db.cmd("HGET", "coupons", coupon)); cp.used = (cp.used || 0) + 1; await db.cmd("HSET", "coupons", coupon, JSON.stringify(cp)); }
      return res.status(200).json({ id, sub, discount, shipping, total: order.total });
    }
    if (a === "coupon" && req.method === "GET") {
      if (!(await db.rate("cp:" + ip, 20, 600))) return res.status(429).json({ ok: false, why: "استني شوية وجربي تاني" });
      const code = clean(req.query.code, 30).toUpperCase();
      const cp = await db.cmd("HGET", "coupons", code);
      if (!cp) return res.status(200).json({ ok: false, why: "الكوبون ده مش موجود" });
      const r = couponDiscount(JSON.parse(cp), Number(req.query.sub) || 0);
      return res.status(200).json({ ...r, code });
    }
    if (a === "reviews" && req.method === "GET") {
      const ids = (await db.cmd("ZREVRANGE", "reviews", "0", "300")) || [];
      let list = (await db.mgetJ(ids.map((i) => "review:" + i))).filter((r) => r && r.status === "approved");
      if (req.query.p) list = list.filter((r) => r.productId === req.query.p);
      return res.status(200).json({ reviews: list.slice(0, 20).map((r) => ({ name: r.name, rating: r.rating, text: r.text, created: r.created, productId: r.productId })) });
    }
    if (a === "review" && req.method === "POST") {
      if (!(await db.rate("rv:" + ip, 3, 3600))) return res.status(429).json({ error: "too_many" });
      const b = A.body(req);
      const rating = Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5));
      if (!clean(b.name, 40) || clean(b.text, 600).length < 3) return res.status(400).json({ error: "data" });
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await db.setJ("review:" + id, { id, productId: clean(b.p, 20), name: clean(b.name, 40), phone: clean(b.phone, 20), rating, text: clean(b.text, 600), status: "pending", created: Date.now() });
      await db.cmd("ZADD", "reviews", String(Date.now()), id);
      return res.status(200).json({ ok: true });
    }
    return res.status(404).json({ error: "unknown" });
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
