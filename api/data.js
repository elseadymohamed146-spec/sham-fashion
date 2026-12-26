// بيانات لوحة التحكم: المؤشرات، الطلبات، العملاء، التقييمات، الكوبونات
const db = require("./_db");
const A = require("./_auth");
const { STATUSES, CHANNELS } = require("./_store");
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
async function allOrders() {
  const ids = (await db.cmd("ZREVRANGE", "orders", "0", "-1")) || [];
  return (await db.mgetJ(ids.map((i) => "order:" + i))).filter(Boolean);
}
const PERM = { stats: "dashboard", orders: "orders", order: "orders", customers: "customers", customer: "customers", reviews: "customers", review: "customers", coupons: "marketing", coupon: "marketing" };

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    const me = await A.auth(req);
    if (!me) return res.status(401).json({ error: "login" });
    if (!db.has()) return res.status(503).json({ error: "no_db" });
    const a = String(req.query.a || "");
    if (!PERM[a]) return res.status(404).json({ error: "unknown" });
    if (!A.can(me, PERM[a])) return res.status(403).json({ error: "no_permission" });
    const b = A.body(req);
    const ok = (o) => res.status(200).json(o || { ok: true });

    if (a === "stats") {
      const orders = await allOrders();
      const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
      const byChannel = Object.fromEntries(CHANNELS.map((s) => [s, 0]));
      const days = 30, start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - days + 1);
      const series = Array.from({ length: days }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + i); return { day: d.toISOString().slice(0, 10), orders: 0, revenue: 0 }; });
      const top = {}, phones = new Set();
      let revenue = 0, pipeline = 0;
      for (const o of orders) {
        byStatus[o.status] = (byStatus[o.status] || 0) + 1;
        byChannel[o.channel] = (byChannel[o.channel] || 0) + 1;
        phones.add(o.customer.phone);
        if (o.status === "delivered") revenue += o.total || 0;
        else if (!["cancelled", "returned"].includes(o.status)) pipeline += o.total || 0;
        const idx = Math.floor((o.created - start.getTime()) / 864e5);
        if (idx >= 0 && idx < days) { series[idx].orders++; if (o.status !== "cancelled") series[idx].revenue += o.total || 0; }
        if (o.status !== "cancelled") for (const l of o.items) { const t = top[l.id] || (top[l.id] = { id: l.id, name: l.name, image: l.image, qty: 0 }); t.qty += l.qty; }
      }
      const ids = (await db.cmd("ZREVRANGE", "reviews", "0", "-1")) || [];
      const reviews = (await db.mgetJ(ids.map((i) => "review:" + i))).filter(Boolean);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      return ok({
        customers: phones.size, orders: orders.length, delivered: byStatus.delivered, cancelled: byStatus.cancelled, newOrders: byStatus.new,
        today: orders.filter((o) => o.created >= today.getTime()).length,
        revenue, pipeline, avg: byStatus.delivered ? Math.round(revenue / byStatus.delivered) : 0,
        byStatus, byChannel, series, top: Object.values(top).sort((x, y) => y.qty - x.qty).slice(0, 6),
        recent: orders.slice(0, 6), pendingReviews: reviews.filter((r) => r.status === "pending").length
      });
    }
    if (a === "orders") return ok({ orders: await allOrders() });
    if (a === "order" && req.method === "POST") {
      let o;
      if (!b.id) { // طلب يدوي
        const num = await db.cmd("INCR", "order:seq");
        const items = (b.items || []).slice(0, 30).map((l) => ({ id: clean(l.id, 20), name: clean(l.name, 80), code: clean(l.code, 20), image: clean(l.image, 120), color: clean(l.color, 40), size: clean(l.size, 40), qty: Math.max(1, parseInt(l.qty, 10) || 1), price: l.price === "" || l.price == null ? null : Number(l.price) }));
        const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0);
        const shipping = b.shipping === "" || b.shipping == null ? null : Number(b.shipping);
        o = { id: String(1000 + num), created: Date.now(), status: "confirmed", channel: CHANNELS.includes(b.channel) ? b.channel : "shop", customer: {}, items, sub, discount: Number(b.discount) || 0, coupon: "", shipping, history: [] };
        o.total = sub - o.discount + (shipping || 0);
        o.hasAsk = items.some((l) => l.price == null);
        await db.cmd("ZADD", "orders", String(o.created), o.id);
      } else {
        o = await db.getJ("order:" + clean(b.id, 20));
        if (!o) return res.status(404).json({ error: "not_found" });
      }
      if (b.customer) o.customer = { name: clean(b.customer.name, 80), phone: clean(b.customer.phone, 20).replace(/[\s-]/g, ""), gov: clean(b.customer.gov, 40), addr: clean(b.customer.addr, 300), pay: clean(b.customer.pay, 40), notes: clean(b.customer.notes, 500) };
      if (b.status && STATUSES.includes(b.status) && b.status !== o.status) { o.status = b.status; o.history.push({ at: Date.now(), status: b.status, by: me.user.name }); }
      for (const k of ["company", "tracking", "note"]) if (b[k] !== undefined) o[k] = clean(b[k], k === "note" ? 1000 : 80);
      if (b.shipping !== undefined && b.id) { o.shipping = b.shipping === "" || b.shipping == null ? null : Number(b.shipping); }
      if (b.discount !== undefined && b.id) o.discount = Math.max(0, Number(b.discount) || 0);
      if (b.prices && b.id) o.items.forEach((l, i) => { if (b.prices[i] !== undefined && b.prices[i] !== "") l.price = Number(b.prices[i]); });
      o.sub = o.items.reduce((s, l) => s + (l.price || 0) * l.qty, 0);
      o.hasAsk = o.items.some((l) => l.price == null);
      o.total = o.sub - (o.discount || 0) + (o.shipping || 0);
      if (!b.id) o.history.push({ at: Date.now(), status: o.status, by: me.user.name + " (يدوي)" });
      await db.setJ("order:" + o.id, o);
      return ok({ order: o });
    }
    if (a === "order" && req.method === "DELETE") {
      if (me.user.role !== "owner") return res.status(403).json({ error: "owner_only" });
      const id = clean(req.query.id, 20); await db.cmd("DEL", "order:" + id); await db.cmd("ZREM", "orders", id); return ok();
    }
    if (a === "customers") {
      const orders = await allOrders(); const extra = await db.hgetallJ("customers"); const map = {};
      for (const o of orders.slice().reverse()) {
        const p = o.customer.phone || "—"; const c = map[p] || (map[p] = { phone: p, name: "", gov: "", orders: 0, delivered: 0, cancelled: 0, spent: 0, first: o.created, last: o.created });
        c.name = o.customer.name || c.name; c.gov = o.customer.gov || c.gov; c.orders++; c.last = o.created;
        if (o.status === "delivered") { c.delivered++; c.spent += o.total || 0; }
        if (o.status === "cancelled" || o.status === "returned") c.cancelled++;
      }
      return ok({ customers: Object.values(map).map((c) => ({ ...c, ...(extra[c.phone] || {}) })).sort((x, y) => y.last - x.last) });
    }
    if (a === "customer" && req.method === "POST") {
      const phone = clean(b.phone, 20); await db.cmd("HSET", "customers", phone, JSON.stringify({ note: clean(b.note, 500), blocked: !!b.blocked })); return ok();
    }
    if (a === "reviews") {
      const ids = (await db.cmd("ZREVRANGE", "reviews", "0", "-1")) || [];
      return ok({ reviews: (await db.mgetJ(ids.map((i) => "review:" + i))).filter(Boolean) });
    }
    if (a === "review" && req.method === "POST") {
      if (!b.id) { // تقييم بيضيفه الأدمن (مثلاً من سكرين شوت واتساب)
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        await db.setJ("review:" + id, { id, productId: clean(b.productId, 20), name: clean(b.name, 40), rating: Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5)), text: clean(b.text, 600), status: "approved", created: Date.now() });
        await db.cmd("ZADD", "reviews", String(Date.now()), id); return ok();
      }
      const r = await db.getJ("review:" + clean(b.id, 30)); if (!r) return res.status(404).json({ error: "not_found" });
      if (["approved", "pending", "hidden"].includes(b.status)) r.status = b.status;
      if (b.reply !== undefined) r.reply = clean(b.reply, 400);
      await db.setJ("review:" + r.id, r); return ok();
    }
    if (a === "review" && req.method === "DELETE") { const id = clean(req.query.id, 30); await db.cmd("DEL", "review:" + id); await db.cmd("ZREM", "reviews", id); return ok(); }
    if (a === "coupons") return ok({ coupons: Object.values(await db.hgetallJ("coupons")) });
    if (a === "coupon" && req.method === "POST") {
      const code = clean(b.code, 30).toUpperCase().replace(/\s+/g, "");
      if (!/^[A-Z0-9\u0600-\u06FF_-]{2,30}$/.test(code)) return res.status(400).json({ error: "code" });
      const old = JSON.parse((await db.cmd("HGET", "coupons", code)) || "{}");
      const c = { code, type: b.type === "fixed" ? "fixed" : "percent", value: Math.max(0, Number(b.value) || 0), minTotal: Math.max(0, Number(b.minTotal) || 0), maxUses: Math.max(0, parseInt(b.maxUses, 10) || 0), expires: /^\d{4}-\d{2}-\d{2}$/.test(b.expires || "") ? b.expires : "", freeShipping: !!b.freeShipping, active: b.active !== false, used: old.used || 0, created: old.created || Date.now() };
      await db.cmd("HSET", "coupons", code, JSON.stringify(c)); return ok();
    }
    if (a === "coupon" && req.method === "DELETE") { await db.cmd("HDEL", "coupons", clean(req.query.code, 30).toUpperCase()); return ok(); }
    return res.status(404).json({ error: "unknown" });
  } catch (e) { return res.status(500).json({ error: String(e.message || e) }); }
};
