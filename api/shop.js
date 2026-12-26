// واجهة المتجر العامة: الكتالوج، الطلبات، الكوبونات، التقييمات
const db = require("./_pg");
const { vercel, ok, err, clean } = require("./_http");
const C = require("./_catalog");
const CHANNELS = ["website", "facebook", "instagram", "whatsapp", "tiktok", "telegram", "shop", "other"];

function couponCalc(c, items, sub) {
  const today = new Date().toISOString().slice(0, 10);
  if (!c || !c.active) return { ok: false, why: "الكوبون ده مش شغال" };
  if (c.starts && today < String(c.starts).slice(0, 10)) return { ok: false, why: "الكوبون ده لسه مابدأش" };
  if (c.expires && today > String(c.expires).slice(0, 10)) return { ok: false, why: "الكوبون ده خلص" };
  if (c.max_uses && Number(c.used) >= Number(c.max_uses)) return { ok: false, why: "الكوبون ده اتستخدم للآخر" };
  if (Number(c.min_total) && sub < Number(c.min_total)) return { ok: false, why: "الكوبون ده لطلبات من " + Number(c.min_total) + " ج.م" };
  const sc = c.scope || {};
  const base = (sc.products && sc.products.length) || (sc.types && sc.types.length)
    ? items.filter((l) => (sc.products || []).includes(l.product_id) || (sc.types || []).includes(l.ptype)).reduce((s, l) => s + (l.price || 0) * l.qty, 0) : sub;
  if (!base) return { ok: false, why: "الكوبون ده مش على القطع اللي في السلة" };
  const v = Number(c.value) || 0;
  let discount;
  if (c.type === "bxgy") { // اشتري X واحصلي على Y: القطع الأرخص هي اللي ببلاش
    const units = items.filter((l) => !(sc.products && sc.products.length || sc.types && sc.types.length) || (sc.products || []).includes(l.product_id) || (sc.types || []).includes(l.ptype))
      .flatMap((l) => Array(l.qty).fill(l.price || 0)).sort((x, y) => x - y);
    const per = (Number(c.buy_qty) || 1) + (Number(c.get_qty) || 1);
    let groups = Math.floor(units.length / per); if (Number(c.max_groups)) groups = Math.min(groups, Number(c.max_groups));
    if (!groups) return { ok: false, why: "العرض محتاج " + per + " قطع على الأقل" };
    discount = units.slice(0, groups * (Number(c.get_qty) || 1)).reduce((s, x) => s + x, 0);
  } else discount = c.type === "fixed" ? Math.min(base, v) : c.type === "shipping" ? 0 : Math.round((base * Math.min(100, v)) / 100);
  if (Number(c.max_discount)) discount = Math.min(discount, Number(c.max_discount));
  return { ok: true, discount, freeShipping: !!c.free_shipping || c.type === "shipping" };
}

async function handler(ctx) {
  const a = String(ctx.query.a || ""), m = ctx.method, b = ctx.body || {};
  if (!db.has()) return err(503, "no_db");
  await db.ensure();

  if (a === "catalog" && m === "GET") {
    const rows = await db.q("SELECT * FROM products WHERE NOT hidden AND NOT archived ORDER BY sort, id");
    const stock = await db.q("SELECT product_id, color, size, on_hand - reserved AS avail FROM variants WHERE tracked AND active");
    const byP = {};
    for (const s of stock) (byP[s.product_id] = byP[s.product_id] || []).push({ color: s.color, size: s.size, avail: Number(s.avail) });
    const products = rows.map(C.rowToProduct).map((p) => {
      const st = byP[p.id];
      if (st) { p.stock = st.map((x) => ({ color: x.color, size: x.size, out: x.avail <= 0 })); if (st.every((x) => x.avail <= 0)) p.soldOut = true; }
      delete p.archived; delete p.hidden; return p;
    });
    return ok({ products, at: Date.now() }, { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" });
  }

  if (a === "order" && m === "POST") {
    // الطلبات الإنتاجية مقفولة لحد ما المالك يفعّلها بعد إدخال مصاريف الشحن والجرد الافتتاحي (نسخ التجربة مفتوحة للاختبار)
    if (db.appEnv() === "production") { const live = await db.one("SELECT value FROM meta WHERE key = 'orders_live'"); if (!live || live.value !== true) return err(503, "orders_disabled"); }
    // إعادة إرسال نفس الطلب (نفس المفتاح) بترجع نفس الرقم قبل أي حد للمحاولات — عشان العميلة ماتتمنعش من إعادة آمنة
    if (clean(b.idem, 60)) { const ex = await db.one("SELECT id, sub, discount, shipping, total FROM orders WHERE idem_key = $1", [clean(b.idem, 60)]); if (ex) return ok({ id: String(ex.id), sub: Number(ex.sub), discount: Number(ex.discount), shipping: db.num(ex.shipping), total: Number(ex.total), duplicate: true }); }
    if (!(await db.rate("order:" + ctx.ip, 8, 600))) return err(429, "too_many");
    const S = await C.config(ctx);
    const c = b.customer || {};
    const phone = clean(c.phone, 20).replace(/[\s-]/g, "");
    if (!clean(c.name, 80) || !/^01[0125]\d{8}$/.test(phone) || !clean(c.gov, 40) || !clean(c.addr, 300)) return err(400, "data");
    const ids = [...new Set((Array.isArray(b.items) ? b.items : []).map((l) => clean(l.id, 30)))];
    if (!ids.length) return err(400, "empty");
    const prods = (await db.q("SELECT * FROM products WHERE id = ANY($1::text[]) AND NOT archived", ["{" + ids.map((i) => '"' + i.replace(/"/g, "") + '"').join(",") + "}"])).map(C.rowToProduct);
    const items = [];
    for (const l of b.items.slice(0, 30)) {
      const p = prods.find((x) => x.id === l.id);
      if (!p || p.hidden) continue;
      if (p.soldOut) return err(409, "sold_out", { product: p.name });
      const color = clean(l.color, 40), size = p.freeSize ? "فري سايز" : p.type === "أطفالي" ? "" : clean(l.size, 40);
      const sku = C.skuOf(p.id, p.colors.length ? color : "", size);
      const v = await db.one("SELECT price FROM variants WHERE sku = $1", [sku]);
      const price = v && v.price != null ? Number(v.price) : p.price;
      items.push({ product_id: p.id, sku, ptype: p.type, name: p.name, code: p.code, image: p.image, color, size, age: clean(l.age, 20), qty: Math.max(1, Math.min(20, parseInt(l.qty, 10) || 1)), price });
    }
    if (!items.length) return err(400, "empty");
    for (const it of items) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO NOTHING", [it.sku, it.product_id, it.color, it.size]);
    const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0);
    const gov = (S.governorates || []).find((g) => g.name === clean(c.gov, 40) && g.active !== false);
    const city = gov && (gov.cities || []).find((x) => x.name === clean(c.city, 60));
    let shipping = city && city.fee !== "" && city.fee != null ? Number(city.fee) : gov && gov.fee !== "" && gov.fee != null ? Number(gov.fee) : null;
    if (S.freeShippingOver && sub >= Number(S.freeShippingOver)) shipping = 0;
    let discount = 0, coupon = "";
    if (b.coupon) {
      const code = clean(b.coupon, 30).toUpperCase();
      const cpRow = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
      const used = cpRow && cpRow.once_per_customer ? await db.one("SELECT 1 FROM orders WHERE coupon = $1 AND customer_phone = $2 AND status <> 'cancelled' LIMIT 1", [code, phone]) : null;
      const r = used ? { ok: false } : couponCalc(cpRow, items, sub);
      if (r.ok) { discount = r.discount; coupon = code; if (r.freeShipping) shipping = 0; }
    }
    const total = sub - discount + (shipping || 0);
    const payload = {
      idem: clean(b.idem, 60), channel: CHANNELS.includes(b.src) ? b.src : "website", coupon, sub, discount, shipping, total, has_ask: items.some((l) => l.price == null), items,
      customer: { name: clean(c.name, 80), phone, gov: clean(c.gov, 40), city: city ? city.name : "", addr: (city ? city.name + " — " : "") + clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) },
      src_detail: { utm: clean(b.utm, 200), ref: clean(b.ref, 200) }, reserve_hours: Number(S.reserveHours) || 48
    };
    try {
      const r = (await db.one("SELECT place_order($1::jsonb) AS r", [payload])).r;
      const o = await db.one("SELECT id, sub, discount, shipping, total FROM orders WHERE id = $1", [r.id]);
      return ok({ id: String(o.id), sub: Number(o.sub), discount: Number(o.discount), shipping: db.num(o.shipping), total: Number(o.total), duplicate: r.duplicate });
    } catch (e) {
      const msg = String(e.message || e);
      if (msg.includes("OUT_OF_STOCK")) { const sku = msg.split("OUT_OF_STOCK:")[1]; const it = items.find((x) => x.sku === sku.trim()); return err(409, "out_of_stock", { product: it ? it.name + " " + [it.color, it.size].filter(Boolean).join(" ") : "" }); }
      if (msg.includes("COUPON_EXHAUSTED")) return err(409, "coupon_exhausted");
      throw e;
    }
  }
  if (a === "wa" && m === "POST") { // العميلة فتحت الواتساب (مش بيع)
    await db.q("UPDATE orders SET wa_opened_at = coalesce(wa_opened_at, now()) WHERE id = $1 AND right(customer_phone, 4) = $2", [parseInt(b.id, 10) || 0, clean(b.p4, 4)]);
    return ok();
  }
  if (a === "coupon" && m === "GET") {
    if (!(await db.rate("cp:" + ctx.ip, 20, 600))) return ok({ ok: false, why: "استني شوية وجربي تاني" });
    const code = clean(ctx.query.code, 30).toUpperCase();
    const cp = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
    if (!cp) return ok({ ok: false, why: "الكوبون ده مش موجود" });
    let items = [];
    try { items = JSON.parse(ctx.query.items || "[]"); } catch (e) {}
    items = items.slice(0, 30).map((l) => ({ product_id: clean(l.id, 30), ptype: clean(l.type, 30), price: Number(l.price) || 0, qty: parseInt(l.qty, 10) || 1 }));
    const sub = Number(ctx.query.sub) || items.reduce((s, l) => s + l.price * l.qty, 0);
    return ok({ ...couponCalc(cp, items, sub), code });
  }
  if (a === "reviews" && m === "GET") {
    const p = clean(ctx.query.p, 30);
    const rows = p ? await db.q("SELECT name, rating, text, created, verified, reply, product_id FROM reviews WHERE status = 'approved' AND product_id = $1 ORDER BY created DESC LIMIT 30", [p])
      : await db.q("SELECT name, rating, text, created, verified, reply, product_id FROM reviews WHERE status = 'approved' ORDER BY created DESC LIMIT 12");
    return ok({ reviews: rows }, { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" });
  }
  if (a === "review" && m === "POST") {
    if (!(await db.rate("rv:" + ctx.ip, 3, 3600))) return err(429, "too_many");
    const rating = Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5));
    if (!clean(b.name, 40) || clean(b.text, 600).length < 3) return err(400, "data");
    const phone = clean(b.phone, 20).replace(/[\s-]/g, ""), pid = clean(b.p, 30);
    const ver = phone ? await db.one("SELECT o.id FROM orders o JOIN order_items i ON i.order_id = o.id WHERE o.customer_phone = $1 AND o.status = 'delivered' AND i.product_id = $2 LIMIT 1", [phone, pid]) : null;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    await db.q("INSERT INTO reviews(id, product_id, name, phone, rating, text, verified, order_id) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)", [id, pid, clean(b.name, 40), phone || null, rating, clean(b.text, 600), !!ver, ver ? ver.id : null]);
    return ok();
  }
  return err(404, "unknown");
}
module.exports = vercel(handler);
module.exports.handler = handler;
module.exports.couponCalc = couponCalc;
