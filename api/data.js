// بيانات لوحة الإدارة — كل إجراء محمي بصلاحية على السيرفر
const db = require("./_pg");
const A = require("./_auth");
const C = require("./_catalog");
const O = require("./_orders");
const { vercel, ok, err, clean } = require("./_http");
const n = db.num;
const PERM = {
  meta: null, stats: "dashboard:view", orders: "orders:view", order: "orders:view", orders_bulk: "orders:edit", orders_export: "orders:export",
  returns: "returns:view", return: "returns:edit", collections: "collections:view", collection: "collections:edit",
  inventory: "inventory:view", variant: "inventory:edit", stock: "inventory:edit", movements: "inventory:view", sync_variants: "inventory:edit",
  products: "catalog:view", product: "catalog:edit", products_bulk: "catalog:edit", product_dup: "catalog:edit", products_reorder: "catalog:edit", products_import: "owner",
  customers: "customers:view", customer: "customers:edit", customer_orders: "customers:view", customers_delete: "owner", reviews: "customers:view", review: "customers:edit",
  coupons: "marketing:view", coupon: "marketing:edit", audit: "owner", usage: "owner", backup: "owner", readiness: "owner", orders_mode: "owner", verify_migration: "owner"
};
const WRITE_OVERRIDE = { order: "orders:edit", review: "customers:edit", coupon: "marketing:edit" };

function range(q) {
  const to = q.to ? new Date(q.to + "T23:59:59") : new Date();
  const from = q.from ? new Date(q.from + "T00:00:00") : new Date(to.getTime() - 29 * 864e5);
  from.setHours(0, 0, 0, 0);
  const len = to.getTime() - from.getTime();
  return { from, to, pfrom: new Date(from.getTime() - len - 1), pto: new Date(from.getTime() - 1) };
}
const pgArr = (a) => "{" + a.map((x) => '"' + String(x).replace(/["\\]/g, "") + '"').join(",") + "}";

async function kpis(from, to) {
  const r = await db.one(`SELECT count(*)::int orders,
    count(*) FILTER (WHERE status = 'new')::int new, count(*) FILTER (WHERE status IN ('pending'))::int pending,
    count(*) FILTER (WHERE status = 'confirmed')::int confirmed, count(*) FILTER (WHERE status IN ('preparing','ready'))::int preparing,
    count(*) FILTER (WHERE status IN ('shipped','transit'))::int shipped, count(*) FILTER (WHERE status = 'delivered')::int delivered,
    count(*) FILTER (WHERE status = 'cancelled')::int cancelled, count(*) FILTER (WHERE status IN ('returned','exchange'))::int returned,
    count(*) FILTER (WHERE status = 'failed')::int failed,
    coalesce(sum(total) FILTER (WHERE status <> 'cancelled'), 0) value,
    coalesce(sum(total) FILTER (WHERE status = 'delivered'), 0) delivered_value,
    coalesce(sum(discount) FILTER (WHERE status = 'delivered'), 0) discounts,
    coalesce(sum(collected_amount), 0) collected, coalesce(sum(remitted_amount), 0) remitted,
    coalesce(sum(cod_amount) FILTER (WHERE status = 'delivered'), 0) - coalesce(sum(collected_amount) FILTER (WHERE status = 'delivered'), 0) uncollected,
    count(DISTINCT customer_phone)::int customers
    FROM orders WHERE created BETWEEN $1 AND $2`, [from, to]);
  const pieces = await db.one("SELECT coalesce(sum(i.qty), 0)::int q FROM order_items i JOIN orders o ON o.id = i.order_id WHERE o.status = 'delivered' AND o.created BETWEEN $1 AND $2", [from, to]);
  const ret = await db.one("SELECT coalesce(sum(refund_amount), 0) v FROM returns WHERE created BETWEEN $1 AND $2 AND status IN ('received','closed')", [from, to]);
  const nc = await db.one("SELECT count(*)::int n FROM customers WHERE first_at BETWEEN $1 AND $2", [from, to]);
  const out = {};
  for (const [k, v] of Object.entries(r)) out[k] = Number(v);
  out.pieces = pieces.q; out.refunds = Number(ret.v); out.newCustomers = nc.n; out.repeatCustomers = Math.max(0, out.customers - nc.n);
  out.net = out.delivered_value - out.refunds;
  out.avg = out.delivered ? Math.round(out.delivered_value / out.delivered) : 0;
  return out;
}

async function handler(ctx) {
  const me = await A.auth(ctx);
  if (!me) return err(401, "login");
  if (!db.has()) return err(503, "no_db");
  await db.ensure();
  const a = String(ctx.query.a || ""), m = ctx.method, b = ctx.body || {}, q = ctx.query, actor = me.user.email;
  if (!(a in PERM)) return err(404, "unknown");
  let perm = PERM[a];
  if (m !== "GET" && WRITE_OVERRIDE[a]) perm = WRITE_OVERRIDE[a];
  if (perm === "owner" ? !A.isOwner(me) : perm && !A.can(me, perm)) return err(403, "no_permission");
  const audit = (action, entity, id, before, after) => db.audit(actor, action, entity, id, before, after, ctx.ip);

  // ---------------- meta ----------------
  if (a === "meta") return ok({ statuses: O.STATUSES, flow: O.FLOW });

  // ---------------- dashboard ----------------
  if (a === "stats") {
    await db.q("SELECT release_expired()");
    const { from, to, pfrom, pto } = range(q);
    const cur = await kpis(from, to), prev = await kpis(pfrom, pto);
    const series = await db.q(`SELECT to_char(date_trunc('day', created), 'YYYY-MM-DD') d, count(*)::int orders, coalesce(sum(total) FILTER (WHERE status <> 'cancelled'), 0) value, coalesce(sum(total) FILTER (WHERE status = 'delivered'), 0) delivered
      FROM orders WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 1`, [from, to]);
    const by = (col) => db.q(`SELECT ${col} k, count(*)::int n, coalesce(sum(total), 0) v FROM orders WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
    const top = await db.q(`SELECT i.product_id id, max(i.name) name, max(i.image) image, sum(i.qty)::int qty, coalesce(sum(i.qty * i.price), 0) v FROM order_items i JOIN orders o ON o.id = i.order_id
      WHERE o.status NOT IN ('cancelled') AND o.created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 4 DESC LIMIT 8`, [from, to]);
    const cats = await db.q(`SELECT coalesce(i.ptype, '—') k, sum(i.qty)::int n, coalesce(sum(i.qty * i.price), 0) v FROM order_items i JOIN orders o ON o.id = i.order_id
      WHERE o.status NOT IN ('cancelled') AND o.created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
    const reasons = await db.q(`SELECT coalesce(cancel_reason, 'بدون سبب') k, count(*)::int n FROM orders WHERE status = 'cancelled' AND created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
    const retReasons = await db.q(`SELECT coalesce(reason, 'بدون سبب') k, count(*)::int n FROM returns WHERE created BETWEEN $1 AND $2 GROUP BY 1 ORDER BY 2 DESC`, [from, to]);
    const inv = await db.one(`SELECT count(*) FILTER (WHERE tracked)::int tracked, count(*) FILTER (WHERE NOT tracked)::int untracked,
      count(*) FILTER (WHERE tracked AND on_hand - reserved <= 0)::int out, count(*) FILTER (WHERE tracked AND on_hand - reserved > 0 AND on_hand - reserved <= min_stock)::int low FROM variants WHERE active`);
    const alerts = {
      unconfirmed: (await db.one("SELECT count(*)::int n FROM orders WHERE status IN ('new','pending') AND created < now() - interval '24 hours'")).n,
      late: (await db.one("SELECT count(*)::int n FROM orders WHERE status IN ('shipped','transit') AND shipped_at < now() - interval '7 days'")).n,
      failed: (await db.one("SELECT count(*)::int n FROM orders WHERE status = 'failed'")).n,
      overdueCollections: (await db.one("SELECT count(*)::int n FROM orders WHERE status = 'delivered' AND cod_amount > 0 AND remitted_amount < collected_amount AND delivered_at < now() - interval '14 days'")).n,
      expiringCoupons: (await db.one("SELECT count(*)::int n FROM coupons WHERE active AND expires BETWEEN current_date AND current_date + 3")).n,
      pendingReviews: (await db.one("SELECT count(*)::int n FROM reviews WHERE status = 'pending'")).n,
      openReturns: (await db.one("SELECT count(*)::int n FROM returns WHERE status IN ('requested','approved')")).n,
      lowStock: inv.low, outOfStock: inv.out
    };
    const recent = await db.q("SELECT id, created, status, customer, total FROM orders ORDER BY created DESC LIMIT 6");
    return ok({ from, to, cur, prev, series, byStatus: await by("status"), byChannel: await by("channel"), byGov: await by("customer->>'gov'"), top, cats, reasons, retReasons, inv, alerts,
      recent: recent.map((o) => ({ id: String(o.id), created: o.created, status: o.status, name: (o.customer || {}).name, total: Number(o.total) })) });
  }

  // ---------------- orders ----------------
  if (a === "orders" || a === "orders_export") {
    const w = [], p = [];
    const add = (sql, v) => { p.push(v); w.push(sql.replace("?", "$" + p.length)); };
    if (q.status && q.status !== "all") add("o.status = ?", q.status);
    if (q.channel) add("o.channel = ?", q.channel);
    if (q.gov) add("o.customer->>'gov' = ?", q.gov);
    if (q.product) add("EXISTS (SELECT 1 FROM order_items i WHERE i.order_id = o.id AND i.product_id = ?)", q.product);
    if (q.ptype) add("EXISTS (SELECT 1 FROM order_items i WHERE i.order_id = o.id AND i.ptype = ?)", q.ptype);
    if (q.phone) add("o.customer_phone = ?", q.phone);
    if (q.from) add("o.created >= ?", new Date(q.from + "T00:00:00"));
    if (q.to) add("o.created <= ?", new Date(q.to + "T23:59:59"));
    if (q.q) { const s = clean(q.q, 60).replace(/^#/, ""); add("(o.id::text = ? OR o.tracking = $" + (p.length + 1) + " OR o.customer_phone LIKE '%' || $" + (p.length + 1) + " || '%' OR o.customer->>'name' ILIKE '%' || $" + (p.length + 1) + " || '%')", s); }
    const where = w.length ? "WHERE " + w.join(" AND ") : "";
    const limit = a === "orders_export" ? 5000 : Math.min(200, parseInt(q.limit, 10) || 50), offset = parseInt(q.offset, 10) || 0;
    const rows = await db.q(`SELECT o.* FROM orders o ${where} ORDER BY o.created DESC LIMIT ${limit} OFFSET ${offset}`, p);
    const total = (await db.one(`SELECT count(*)::int n FROM orders o ${where}`, p)).n;
    const ids = rows.map((r) => r.id);
    const items = ids.length ? await db.q("SELECT * FROM order_items WHERE order_id = ANY($1::bigint[]) ORDER BY id", ["{" + ids.join(",") + "}"]) : [];
    const counts = await db.q("SELECT status, count(*)::int n FROM orders GROUP BY 1");
    if (a === "orders_export") await audit("export", "orders", null, null, { count: rows.length, filters: q });
    return ok({ orders: rows.map((o) => O.shape(o, items.filter((i) => String(i.order_id) === String(o.id)))), total, counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) });
  }
  if (a === "order" && m === "GET") { const o = await O.full(parseInt(q.id, 10)); return o ? ok({ order: o }) : err(404, "not_found"); }
  if (a === "order" && m === "POST") {
    if (!b.id) { // طلب يدوي (سوشيال/تليفون/المحل) — بيعدّي على نفس دالة الحجز
      const prods = (await db.q("SELECT * FROM products")).map(C.rowToProduct);
      const items = (b.items || []).slice(0, 30).map((l) => { const pr = prods.find((x) => x.id === l.id) || {}; const color = clean(l.color, 40), size = clean(l.size, 40);
        return { product_id: pr.id || null, sku: pr.id ? C.skuOf(pr.id, pr.colors && pr.colors.length ? color : "", pr.freeSize ? "فري سايز" : size) : null, ptype: pr.type || null, name: pr.name || clean(l.name, 80), code: pr.code || "", image: pr.image || "", color, size, age: "", qty: Math.max(1, parseInt(l.qty, 10) || 1), price: l.price === "" || l.price == null ? null : Number(l.price) }; }).filter((l) => l.name);
      if (!items.length) return err(400, "empty");
      for (const it of items) if (it.sku) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO NOTHING", [it.sku, it.product_id, it.color, it.size]);
      const sub = items.reduce((s, l) => s + (l.price || 0) * l.qty, 0), shipping = n(b.shipping), discount = Number(b.discount) || 0;
      const c = b.customer || {};
      try {
        const r = (await db.one("SELECT place_order($1::jsonb) AS r", [{ idem: clean(b.idem, 60), channel: clean(b.channel, 20) || "shop", coupon: "", sub, discount, shipping, total: sub - discount + (shipping || 0), has_ask: items.some((l) => l.price == null), items, actor: me.user.name + " (يدوي)",
          customer: { name: clean(c.name, 80), phone: clean(c.phone, 20).replace(/[\s-]/g, ""), gov: clean(c.gov, 40), addr: clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) }, reserve_hours: 72 }])).r;
        await audit("order_create_manual", "order", r.id, null, { channel: b.channel, total: sub - discount + (shipping || 0) });
        return ok({ order: await O.full(r.id) });
      } catch (e) { if (String(e.message).includes("OUT_OF_STOCK")) return err(409, "out_of_stock"); throw e; }
    }
    const id = parseInt(b.id, 10), before = await O.full(id);
    if (!before) return err(404, "not_found");
    const sets = [], p = [id];
    const set = (col, v) => { p.push(v); sets.push(col + " = $" + p.length); };
    if (b.customer) { const c = b.customer; set("customer", { name: clean(c.name, 80), phone: clean(c.phone, 20).replace(/[\s-]/g, ""), gov: clean(c.gov, 40), addr: clean(c.addr, 300), pay: clean(c.pay, 40), notes: clean(c.notes, 500) }); set("customer_phone", clean(c.phone, 20).replace(/[\s-]/g, "")); }
    for (const [k, col, len] of [["company", "company", 60], ["tracking", "tracking", 60], ["note", "note", 1000], ["externalRef", "external_ref", 60]]) if (b[k] !== undefined) set(col, clean(b[k], len));
    for (const [k, col] of [["shipping", "shipping"], ["discount", "discount"], ["cod", "cod_amount"], ["courierFee", "courier_fee"], ["returnFee", "return_fee"]]) if (b[k] !== undefined) set(col, k === "shipping" ? n(b[k]) : Number(b[k]) || 0);
    if (sets.length) await db.q("UPDATE orders SET " + sets.join(", ") + ", updated = now() WHERE id = $1", p);
    if (Array.isArray(b.prices)) for (const [i, it] of before.items.entries()) if (b.prices[i] !== undefined && b.prices[i] !== "" && Number(b.prices[i]) !== it.price) await db.q("UPDATE order_items SET price = $2 WHERE id = $1", [it.id, Number(b.prices[i])]);
    await db.q(`UPDATE orders o SET sub = s.sub, has_ask = s.ask, total = s.sub - o.discount + coalesce(o.shipping, 0) FROM (SELECT coalesce(sum(qty * price), 0) sub, bool_or(price IS NULL) ask FROM order_items WHERE order_id = $1) s WHERE o.id = $1`, [id]);
    if (b.status && b.status !== before.status) {
      try { await O.changeStatus(id, b.status, me.user.name, { reason: clean(b.reason, 200), note: clean(b.statusNote, 200) }); }
      catch (e) { if (e.status) return err(e.status, e.message, { from: e.from, to: e.to }); if (String(e.message).includes("OUT_OF_STOCK")) return err(409, "out_of_stock"); throw e; }
    }
    const after = await O.full(id);
    await audit("order_update", "order", id, { status: before.status, total: before.total, shipping: before.shipping, discount: before.discount }, { status: after.status, total: after.total, shipping: after.shipping, discount: after.discount });
    return ok({ order: after });
  }
  if (a === "order" && m === "DELETE") {
    if (!A.isOwner(me)) return err(403, "owner_only");
    const id = parseInt(q.id, 10), reason = clean(q.reason, 200), o = await O.full(id);
    if (!o) return err(404, "not_found");
    if (o.status !== "cancelled" || !reason) return err(400, "only_cancelled_with_reason");
    await audit("order_delete", "order", id, o, { reason });
    await db.q("DELETE FROM returns WHERE order_id = $1", [id]);
    await db.q("DELETE FROM orders WHERE id = $1", [id]);
    return ok();
  }
  if (a === "orders_bulk") {
    const res = [];
    for (const id of (b.ids || []).slice(0, 200)) {
      try { await O.changeStatus(parseInt(id, 10), b.status, me.user.name, { reason: clean(b.reason, 200) }); res.push({ id, ok: true }); }
      catch (e) { res.push({ id, ok: false, error: e.message }); }
    }
    await audit("orders_bulk_status", "order", null, null, { status: b.status, count: res.filter((r) => r.ok).length });
    return ok({ results: res });
  }

  // ---------------- returns ----------------
  if (a === "returns") return ok({ returns: (await db.q("SELECT r.*, o.customer FROM returns r JOIN orders o ON o.id = r.order_id ORDER BY r.created DESC LIMIT 300")).map((r) => ({ ...r, id: String(r.id), order_id: String(r.order_id), refund_amount: Number(r.refund_amount), price_diff: Number(r.price_diff), shipping_cost: Number(r.shipping_cost) })) });
  if (a === "return") {
    let r = b.id ? await db.one("SELECT * FROM returns WHERE id = $1", [parseInt(b.id, 10)]) : null;
    if (!r) { // إنشاء مرتجع يدوي على طلب
      const o = await O.full(parseInt(b.orderId, 10)); if (!o) return err(404, "not_found");
      r = await db.one("INSERT INTO returns(order_id, type, items, reason, history) VALUES ($1,$2,$3,$4,$5) RETURNING *", [o.id, b.type === "exchange" ? "exchange" : "return", (b.items && b.items.length ? b.items : o.items.map((i) => ({ product_id: i.productId, sku: i.sku, name: i.name, color: i.color, size: i.size, qty: i.qty, price: i.price }))), clean(b.reason, 200), [{ at: new Date().toISOString(), status: "requested", by: me.user.name }]]);
    }
    const before = { ...r };
    const next = clean(b.status, 20) || r.status;
    const FLOWR = { requested: ["approved", "rejected"], approved: ["received", "rejected"], received: ["closed"], closed: [], rejected: [] };
    if (next !== r.status) {
      if (!FLOWR[r.status].includes(next)) return err(400, "bad_transition");
      if (["approved", "rejected"].includes(next) && !A.can(me, "returns:approve")) return err(403, "no_permission");
    }
    const hist = (r.history || []).concat(next !== r.status ? [{ at: new Date().toISOString(), status: next, by: me.user.name }] : []);
    await db.q(`UPDATE returns SET status = $2, reason = $3, condition = $4, restock = $5, refund_method = $6, refund_amount = $7, price_diff = $8, shipping_cost = $9, note = $10, history = $11, approved_by = CASE WHEN $2 = 'approved' THEN $12 ELSE approved_by END WHERE id = $1`,
      [r.id, next, b.reason !== undefined ? clean(b.reason, 200) : r.reason, b.condition !== undefined ? clean(b.condition, 40) : r.condition, b.restock !== undefined ? !!b.restock : r.restock, b.refundMethod !== undefined ? clean(b.refundMethod, 40) : r.refund_method,
        b.refundAmount !== undefined ? Number(b.refundAmount) || 0 : r.refund_amount, b.priceDiff !== undefined ? Number(b.priceDiff) || 0 : r.price_diff, b.shippingCost !== undefined ? Number(b.shippingCost) || 0 : r.shipping_cost, b.note !== undefined ? clean(b.note, 500) : r.note, hist, me.user.name]);
    r = await db.one("SELECT * FROM returns WHERE id = $1", [r.id]);
    if (r.status === "received" && !r.stock_done) { // إرجاع للمخزون بعد الفحص، أو تسجيل تالف
      for (const it of r.items || []) {
        const v = it.sku ? await db.one("SELECT tracked FROM variants WHERE sku = $1", [it.sku]) : null;
        if (!v || !v.tracked) continue;
        if (r.restock && r.condition !== "damaged") await db.q("SELECT stock_move($1, 'return', $2, $3, $4)", [it.sku, Number(it.qty) || 1, "مرتجع طلب #" + r.order_id, actor]);
        else await db.q("INSERT INTO inventory_movements(sku, type, qty, return_id, order_id, note, actor) VALUES ($1, 'damage_return', $2, $3, $4, $5, $6)", [it.sku, Number(it.qty) || 1, r.id, r.order_id, "مرتجع غير صالح للبيع", actor]);
      }
      await db.q("UPDATE returns SET stock_done = true WHERE id = $1", [r.id]);
    }
    await audit("return_update", "return", r.id, { status: before.status }, { status: r.status, refund: Number(r.refund_amount) });
    return ok({ return: r });
  }

  // ---------------- collections (COD) ----------------
  if (a === "collections") {
    const rows = await db.q("SELECT * FROM orders WHERE status IN ('shipped','transit','delivered','failed','returned') AND (cod_amount > 0 OR collected_amount > 0) ORDER BY coalesce(delivered_at, shipped_at, created) DESC LIMIT 500");
    const list = rows.map((o) => O.shape(o));
    const sum = (f) => list.reduce((s, o) => s + f(o), 0);
    return ok({ orders: list, totals: { toCollect: sum((o) => (["shipped", "transit"].includes(o.status) ? o.cod : 0)), collected: sum((o) => o.collected), remitted: sum((o) => o.remitted), fees: sum((o) => o.courierFee + o.returnFee), due: sum((o) => o.collected - o.remitted) } });
  }
  if (a === "collection") {
    for (const id of (b.ids || []).slice(0, 300)) {
      const o = await db.one("SELECT * FROM orders WHERE id = $1", [parseInt(id, 10)]); if (!o) continue;
      if (b.markRemitted) await db.q("UPDATE orders SET remitted_amount = collected_amount - courier_fee - return_fee, remitted_at = now() WHERE id = $1", [o.id]);
      else await db.q("UPDATE orders SET collected_amount = $2, remitted_amount = $3, courier_fee = $4, return_fee = $5, collected_at = CASE WHEN $2 > 0 THEN coalesce(collected_at, now()) ELSE NULL END, remitted_at = CASE WHEN $3 > 0 THEN coalesce(remitted_at, now()) ELSE NULL END WHERE id = $1",
        [o.id, Number(b.collected ?? o.collected_amount) || 0, Number(b.remitted ?? o.remitted_amount) || 0, Number(b.courierFee ?? o.courier_fee) || 0, Number(b.returnFee ?? o.return_fee) || 0]);
    }
    await audit("collection_update", "order", (b.ids || []).join(","), null, b);
    return ok();
  }

  // ---------------- inventory ----------------
  if (a === "inventory") { // مقسّم على صفحات من السيرفر: آلاف المقاسات مش بتتحمّل مرة واحدة
    const w = ["v.active"], p = [];
    const add = (sql, val) => { p.push(val); w.push(sql.split("?").join("$" + p.length)); };
    if (q.product) add("v.product_id = ?", q.product);
    if (q.q) add("(p.name ILIKE '%' || ? || '%' OR p.code = ? OR v.sku ILIKE '%' || ? || '%' OR v.color ILIKE '%' || ? || '%')", clean(q.q, 60));
    const F = { tracked: "v.tracked", untracked: "NOT v.tracked", low: "v.tracked AND v.on_hand - v.reserved > 0 AND v.on_hand - v.reserved <= v.min_stock", out: "v.tracked AND v.on_hand - v.reserved <= 0", reserved: "v.reserved > 0" };
    if (F[q.filter]) w.push(F[q.filter]);
    const where = "WHERE " + w.join(" AND "), limit = Math.min(1000, parseInt(q.limit, 10) || 300), offset = parseInt(q.offset, 10) || 0;
    const rows = await db.q(`SELECT v.*, p.name, p.code, p.type, (p.images->>0) image FROM variants v LEFT JOIN products p ON p.id = v.product_id ${where} ORDER BY p.sort, v.product_id, v.color, v.size LIMIT ${limit} OFFSET ${offset}`, p);
    const total = (await db.one(`SELECT count(*)::int n FROM variants v LEFT JOIN products p ON p.id = v.product_id ${where}`, p)).n;
    const sum = await db.one(`SELECT count(*)::int all_n, count(*) FILTER (WHERE tracked)::int tracked, coalesce(sum(greatest(on_hand - reserved, 0)) FILTER (WHERE tracked), 0)::int avail, coalesce(sum(reserved) FILTER (WHERE tracked), 0)::int reserved, count(*) FILTER (WHERE tracked AND on_hand - reserved <= 0)::int out FROM variants WHERE active`);
    return ok({ total, summary: sum, variants: rows.map((v) => ({ sku: v.sku, productId: v.product_id, name: v.name, code: v.code, type: v.type, image: v.image, color: v.color, size: v.size, barcode: v.barcode, tracked: v.tracked, onHand: Number(v.on_hand), reserved: Number(v.reserved), available: Number(v.on_hand) - Number(v.reserved), min: Number(v.min_stock), price: n(v.price), externalRef: v.external_ref, updated: v.updated })) });
  }
  if (a === "variant") {
    const v = await db.one("SELECT * FROM variants WHERE sku = $1", [clean(b.sku, 60)]); if (!v) return err(404, "not_found");
    await db.q("UPDATE variants SET tracked = $2, min_stock = $3, price = $4, barcode = $5, external_ref = $6, updated = now() WHERE sku = $1",
      [v.sku, b.tracked !== undefined ? !!b.tracked : v.tracked, b.min !== undefined ? Math.max(0, parseInt(b.min, 10) || 0) : v.min_stock, b.price !== undefined ? n(b.price) : v.price, b.barcode !== undefined ? clean(b.barcode, 40) || null : v.barcode, b.externalRef !== undefined ? clean(b.externalRef, 60) || null : v.external_ref]);
    await audit("variant_update", "variant", v.sku, { tracked: v.tracked, min: v.min_stock, price: n(v.price) }, { tracked: b.tracked, min: b.min, price: b.price });
    return ok();
  }
  if (a === "stock") {
    const type = clean(b.type, 20), qty = parseInt(b.qty, 10);
    if (!["opening", "add", "damage", "count"].includes(type) || !(qty >= 0)) return err(400, "data");
    try { const r = (await db.one("SELECT stock_move($1, $2, $3, $4, $5) AS r", [clean(b.sku, 60), type, qty, clean(b.note, 200), actor])).r; await audit("stock_" + type, "variant", b.sku, null, { qty, ...r }); return ok(r); }
    catch (e) { const msg = String(e.message); if (msg.includes("NEGATIVE_STOCK")) return err(400, "negative_stock"); if (msg.includes("NOT_FOUND")) return err(404, "not_found"); throw e; }
  }
  if (a === "movements") return ok({ movements: await db.q(`SELECT m.*, v.product_id, v.color, v.size FROM inventory_movements m LEFT JOIN variants v ON v.sku = m.sku ${q.sku ? "WHERE m.sku = $1" : ""} ORDER BY m.at DESC, m.id DESC LIMIT 300`, q.sku ? [q.sku] : []) });
  if (a === "sync_variants") {
    const S = await C.config(ctx); let count = 0;
    for (const r of await db.q("SELECT * FROM products WHERE NOT archived")) count += await C.syncVariants(C.rowToProduct(r), S);
    await audit("variants_sync", "variant", null, null, { count });
    return ok({ count });
  }

  // ---------------- products ----------------
  if (a === "products") return ok({ products: (await db.q("SELECT * FROM products ORDER BY sort, id")).map(C.rowToProduct) });
  if (a === "product") {
    const p = b.product || {};
    const id = clean(p.id, 30).toLowerCase().replace(/[^a-z0-9_-]/g, "") || "p" + Date.now().toString(36);
    if (!clean(p.name, 120)) return err(400, "name");
    const code = clean(p.code, 30) || null;
    if (code) { const dup = await db.one("SELECT id FROM products WHERE code = $1 AND id <> $2", [code, id]); if (dup) return err(409, "code_exists", { id: dup.id }); }
    const before = await db.one("SELECT * FROM products WHERE id = $1", [id]);
    const vals = [id, code, clean(p.name, 120), clean(p.type, 30), (p.colors || []).map((c) => clean(c, 40)).filter(Boolean), n(p.price), n(p.comparePrice), clean(p.note, 400),
      (p.images || []).map((s) => clean(s, 200)).filter((s) => /^(images|videos)\/[\w./-]+$|^https:\/\//.test(s)), clean(p.video, 200) || null, p.attrs && typeof p.attrs === "object" ? p.attrs : {}, !!p.isNew, !!p.soldOut, !!p.hidden, !!p.freeSize, !!p.archived,
      before ? before.sort : ((await db.one("SELECT coalesce(min(sort), 0) - 1 s FROM products")).s)];
    await db.q(`INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, video, attrs, is_new, sold_out, hidden, free_size, archived, sort) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
      ON CONFLICT (id) DO UPDATE SET code = excluded.code, name = excluded.name, type = excluded.type, colors = excluded.colors, price = excluded.price, compare_price = excluded.compare_price, note = excluded.note, images = excluded.images, video = excluded.video, attrs = excluded.attrs,
      is_new = excluded.is_new, sold_out = excluded.sold_out, hidden = excluded.hidden, free_size = excluded.free_size, archived = excluded.archived, updated = now()`, vals);
    const after = await db.one("SELECT * FROM products WHERE id = $1", [id]);
    await C.syncVariants(C.rowToProduct(after), await C.config(ctx));
    const pick = (r) => r && { name: r.name, code: r.code, price: n(r.price), comparePrice: n(r.compare_price), type: r.type, hidden: r.hidden, archived: r.archived, soldOut: r.sold_out };
    await audit(before ? (n(before.price) !== n(after.price) ? "price_change" : "product_update") : "product_create", "product", id, pick(before), pick(after));
    return ok({ product: C.rowToProduct(after) });
  }
  if (a === "products_bulk") {
    const ids = pgArr((b.ids || []).slice(0, 1000)), v = b.value;
    const ops = {
      price_set: ["price = $2", [n(v)]], price_pct: ["price = round(price * (1 + $2::numeric / 100))", [Number(v) || 0]], price_add: ["price = price + $2::numeric", [Number(v) || 0]],
      compare_set: ["compare_price = $2", [n(v)]], type: ["type = $2", [clean(v, 30)]], hide: ["hidden = true", []], show: ["hidden = false", []], archive: ["archived = true, hidden = true", []], unarchive: ["archived = false", []],
      new_on: ["is_new = true", []], new_off: ["is_new = false", []], sold_on: ["sold_out = true", []], sold_off: ["sold_out = false", []], free_on: ["free_size = true", []], free_off: ["free_size = false", []]
    };
    const op = ops[b.op]; if (!op) return err(400, "op");
    const before = await db.q("SELECT id, price, type, hidden FROM products WHERE id = ANY($1::text[])", [ids]);
    await db.q(`UPDATE products SET ${op[0]}, updated = now() WHERE id = ANY($1::text[])`, [ids, ...op[1]]);
    await audit("products_bulk_" + b.op, "product", null, { count: before.length, sample: before.slice(0, 20) }, { value: v });
    if (["free_on", "free_off"].includes(b.op)) { const S = await C.config(ctx); for (const r of await db.q("SELECT * FROM products WHERE id = ANY($1::text[])", [ids])) await C.syncVariants(C.rowToProduct(r), S); }
    return ok({ count: before.length });
  }
  if (a === "product_dup") {
    const src = await db.one("SELECT * FROM products WHERE id = $1", [clean(b.id, 30)]); if (!src) return err(404, "not_found");
    const id = src.id + "-" + Date.now().toString(36).slice(-4);
    await db.q("INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, video, attrs, is_new, sold_out, hidden, free_size, archived, sort) SELECT $2, NULL, name || ' (نسخة)', type, colors, price, compare_price, note, images, video, attrs, is_new, false, true, free_size, false, sort FROM products WHERE id = $1", [src.id, id]);
    await audit("product_duplicate", "product", id, { from: src.id }, null);
    return ok({ id });
  }
  if (a === "products_reorder") {
    const ids = (b.ids || []).slice(0, 2000);
    for (let i = 0; i < ids.length; i++) await db.q("UPDATE products SET sort = $2 WHERE id = $1", [clean(ids[i], 30), i]);
    return ok();
  }
  if (a === "products_import") { // ترحيل من products.js — بيقارن العدد قبل وبعد
    const P = b.source === "rows" ? (b.rows || []) : await C.staticFile(ctx, "products.js");
    const existing = (await db.one("SELECT count(*)::int n FROM products")).n;
    if (existing && b.source !== "rows" && !b.force) return err(409, "not_empty", { existing });
    let i = 0;
    for (const p of P) {
      await db.q(`INSERT INTO products(id, code, name, type, colors, price, compare_price, note, images, is_new, sold_out, hidden, free_size, sort, attrs) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
        ON CONFLICT (id) DO UPDATE SET code = excluded.code, name = excluded.name, type = excluded.type, colors = excluded.colors, price = excluded.price, compare_price = excluded.compare_price, note = excluded.note, images = excluded.images, is_new = excluded.is_new, sold_out = excluded.sold_out, hidden = excluded.hidden, free_size = excluded.free_size, attrs = excluded.attrs, updated = now()`,
        [clean(p.id, 30), clean(p.code, 30) || null, clean(p.name, 120), clean(p.type, 30), p.colors || [], n(p.price), n(p.comparePrice), clean(p.note, 400), p.images && p.images.length ? p.images : [p.image, p.image2].filter(Boolean), !!p.isNew, !!p.soldOut, !!p.hidden, !!p.freeSize, b.source === "rows" ? (parseInt(p.sort, 10) || i) : i, p.attrs || {}]);
      i++;
    }
    const after = (await db.one("SELECT count(*)::int n FROM products")).n;
    const S = await C.config(ctx); let variants = 0;
    for (const r of await db.q("SELECT * FROM products")) variants += await C.syncVariants(C.rowToProduct(r), S);
    await audit("products_import", "product", null, { count: existing }, { source: b.source || "static", rows: P.length, count: after, variants });
    return ok({ source: P.length, before: existing, after, variants });
  }

  // ---------------- customers & reviews ----------------
  if (a === "customers") {
    const rows = await db.q(`SELECT c.*, count(o.id)::int orders, count(o.id) FILTER (WHERE o.status = 'delivered')::int delivered, count(o.id) FILTER (WHERE o.status IN ('cancelled','returned','failed'))::int problems,
      coalesce(sum(o.total) FILTER (WHERE o.status = 'delivered'), 0) spent, min(o.created) first_order, max(o.created) last_order
      FROM customers c LEFT JOIN orders o ON o.customer_phone = c.phone GROUP BY c.phone ORDER BY max(o.created) DESC NULLS LAST LIMIT 2000`);
    return ok({ customers: rows.map((c) => ({ phone: c.phone, name: c.name, gov: c.gov, addresses: c.addresses, tags: c.tags, note: c.note, blocked: c.blocked, orders: c.orders, delivered: c.delivered, problems: c.problems, spent: Number(c.spent), first: c.first_order, last: c.last_order,
      segment: (c.tags || []).includes("wholesale") ? "wholesale" : (c.tags || []).includes("vip") || Number(c.spent) >= 5000 ? "vip" : c.orders > 1 ? "repeat" : "new" })) });
  }
  if (a === "customer") {
    const phone = clean(b.phone, 20);
    const before = await db.one("SELECT tags, note, blocked FROM customers WHERE phone = $1", [phone]);
    await db.q("UPDATE customers SET tags = $2, note = $3, blocked = $4 WHERE phone = $1", [phone, (b.tags || []).map((t) => clean(t, 20)).slice(0, 10), clean(b.note, 500), !!b.blocked]);
    await audit("customer_update", "customer", phone.slice(-4), before, { tags: b.tags, blocked: !!b.blocked });
    return ok();
  }
  if (a === "customer_orders") { const rows = await db.q("SELECT * FROM orders WHERE customer_phone = $1 ORDER BY created DESC LIMIT 100", [clean(q.phone, 20)]); return ok({ orders: rows.map((o) => O.shape(o)) }); }
  if (a === "customers_delete") { // بيمسح بيانات العميلة بس — الطلبات بتفضل (للسجل المالي) وبيتشال منها الربط
    const phones = (b.phones || []).map((x) => clean(x, 20)).slice(0, 500);
    for (const ph of phones) await db.q("DELETE FROM customers WHERE phone = $1", [ph]);
    await audit("customers_delete", "customer", null, null, { count: phones.length });
    return ok({ count: phones.length });
  }
  if (a === "reviews" && m === "GET") return ok({ reviews: await db.q("SELECT * FROM reviews ORDER BY created DESC LIMIT 500") });
  if (a === "review" && m === "POST") {
    if (!b.id) { await db.q("INSERT INTO reviews(id, product_id, name, rating, text, status) VALUES ($1,$2,$3,$4,$5,'approved')", [Date.now().toString(36) + Math.random().toString(36).slice(2, 6), clean(b.productId, 30) || null, clean(b.name, 40), Math.max(1, Math.min(5, parseInt(b.rating, 10) || 5)), clean(b.text, 600)]); return ok(); }
    const r = await db.one("SELECT * FROM reviews WHERE id = $1", [clean(b.id, 30)]); if (!r) return err(404, "not_found");
    await db.q("UPDATE reviews SET status = $2, reply = $3 WHERE id = $1", [r.id, ["approved", "pending", "hidden"].includes(b.status) ? b.status : r.status, b.reply !== undefined ? clean(b.reply, 400) : r.reply]);
    await audit("review_" + (b.status || "update"), "review", r.id, { status: r.status }, { status: b.status });
    return ok();
  }
  if (a === "review" && m === "DELETE") { await db.q("DELETE FROM reviews WHERE id = $1", [clean(q.id, 30)]); await audit("review_delete", "review", q.id); return ok(); }

  // ---------------- coupons ----------------
  if (a === "coupons" && m === "GET") {
    const k = await db.one("SELECT count(*)::int orders, coalesce(sum(discount), 0) disc, coalesce(sum(total), 0) net FROM orders WHERE coupon IS NOT NULL AND status <> 'cancelled'");
    const act = await db.one("SELECT count(*)::int n FROM coupons WHERE active AND (expires IS NULL OR expires >= current_date) AND (max_uses = 0 OR used < max_uses)");
    return ok({ coupons: (await db.q("SELECT * FROM coupons ORDER BY created DESC")).map((c) => ({ ...c, value: Number(c.value), min_total: Number(c.min_total), max_discount: Number(c.max_discount) })), stats: { active: act.n, orders: k.orders, discounts: Number(k.disc), net: Number(k.net) } });
  }
  if (a === "coupon" && m === "POST") {
    const code = clean(b.code, 30).toUpperCase().replace(/\s+/g, "");
    if (!/^[A-Z0-9\u0600-\u06FF_-]{2,30}$/.test(code)) return err(400, "code");
    const before = await db.one("SELECT * FROM coupons WHERE code = $1", [code]);
    const d = (x) => (/^\d{4}-\d{2}-\d{2}$/.test(x || "") ? x : null);
    await db.q(`INSERT INTO coupons(code, type, value, min_total, max_uses, starts, expires, free_shipping, scope, active, buy_qty, get_qty, max_groups, max_discount, once_per_customer) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      ON CONFLICT (code) DO UPDATE SET type = excluded.type, value = excluded.value, min_total = excluded.min_total, max_uses = excluded.max_uses, starts = excluded.starts, expires = excluded.expires, free_shipping = excluded.free_shipping, scope = excluded.scope, active = excluded.active,
      buy_qty = excluded.buy_qty, get_qty = excluded.get_qty, max_groups = excluded.max_groups, max_discount = excluded.max_discount, once_per_customer = excluded.once_per_customer`,
      [code, ["percent", "fixed", "shipping", "bxgy"].includes(b.type) ? b.type : "percent", Math.max(0, Number(b.value) || 0), Math.max(0, Number(b.minTotal) || 0), Math.max(0, parseInt(b.maxUses, 10) || 0), d(b.starts), d(b.expires), !!b.freeShipping,
        { products: (b.scope && b.scope.products) || [], types: (b.scope && b.scope.types) || [] }, b.active !== false,
        Math.max(0, parseInt(b.buyQty, 10) || 0), Math.max(0, parseInt(b.getQty, 10) || 0), Math.max(0, parseInt(b.maxGroups, 10) || 0), Math.max(0, Number(b.maxDiscount) || 0), !!b.oncePerCustomer]);
    await audit(before ? "coupon_update" : "coupon_create", "coupon", code, before, b);
    return ok();
  }
  if (a === "coupon" && m === "DELETE") { await db.q("DELETE FROM coupons WHERE code = $1", [clean(q.code, 30).toUpperCase()]); await audit("coupon_delete", "coupon", q.code); return ok(); }

  // ---------------- production readiness ----------------
  if (a === "readiness" || a === "orders_mode") {
    const S = await C.config(ctx);
    const govs = (S.governorates || []).filter((g) => g.active !== false);
    const noFee = govs.filter((g) => g.fee === "" || g.fee == null).map((g) => g.name);
    const untracked = await db.q(`SELECT p.id, p.name, count(*)::int n FROM variants v JOIN products p ON p.id = v.product_id WHERE v.active AND NOT v.tracked AND NOT p.hidden AND NOT p.archived GROUP BY p.id, p.name ORDER BY p.name`);
    const noPrice = await db.q("SELECT id, name FROM products WHERE price IS NULL AND NOT hidden AND NOT archived ORDER BY name");
    const totalP = (await db.one("SELECT count(*)::int n FROM products WHERE NOT hidden AND NOT archived")).n;
    const live = await db.one("SELECT value FROM meta WHERE key = 'orders_live'");
    const checks = [
      { key: "products", ok: totalP > 0, label: "المنتجات منقولة لقاعدة البيانات", detail: totalP + " منتج منشور" },
      { key: "shipping", ok: govs.length > 0 && noFee.length === 0, label: "مصاريف الشحن متحطة لكل المحافظات المتاحة", detail: noFee.length ? noFee.length + " محافظة من غير سعر: " + noFee.slice(0, 8).join("، ") : "تمام" },
      { key: "inventory", ok: totalP > 0 && untracked.length === 0, label: "جرد افتتاحي فعلي لكل الألوان والمقاسات المنشورة", detail: untracked.length ? untracked.length + " منتج فيه مقاسات من غير جرد (الكمية مش معلومة)" : "تمام" }
    ];
    const warnings = noPrice.length ? [noPrice.length + " منتج منشور من غير سعر (هيظهر \"السعر على الواتساب\")"] : [];
    if (a === "readiness") return ok({ env: db.appEnv(), live: !!(live && live.value === true), checks, warnings, untracked: untracked.slice(0, 50), noFee });
    const want = !!b.live;
    if (want && checks.some((c) => !c.ok)) return err(400, "not_ready", { checks });
    await db.q("INSERT INTO meta(key, value) VALUES ('orders_live', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [JSON.stringify(want)]);
    await audit(want ? "orders_live_on" : "orders_live_off", "system", null, { live: !!(live && live.value) }, { live: want });
    return ok({ live: want });
  }
  if (a === "verify_migration") { // مقارنة حقل بحقل بين products.js وقاعدة البيانات — مش العدد بس
    const src = await C.staticFile(ctx, "products.js");
    const rows = (await db.q("SELECT * FROM products")).map(C.rowToProduct);
    const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
    const norm = (v) => JSON.stringify(v ?? null);
    const diffs = [], missing = [];
    for (const p of src) {
      const r = byId[p.id]; if (!r) { missing.push(p.id); continue; }
      const imgs = p.images && p.images.length ? p.images : [p.image, p.image2].filter(Boolean);
      const pairs = [["code", p.code || "", r.code || ""], ["name", p.name, r.name], ["type", p.type, r.type], ["price", p.price ?? null, r.price], ["colors", p.colors || [], r.colors], ["note", p.note || "", r.note || ""], ["images", imgs, r.images], ["isNew", !!p.isNew, r.isNew], ["soldOut", !!p.soldOut, r.soldOut], ["hidden", !!p.hidden, r.hidden]];
      for (const [f, x, y] of pairs) if (norm(x) !== norm(y)) diffs.push({ id: p.id, field: f, source: x, db: y });
    }
    const extra = rows.filter((r) => !src.some((p) => p.id === r.id)).map((r) => r.id);
    return ok({ source: src.length, db: rows.length, missing, extra, diffs: diffs.slice(0, 300), diffCount: diffs.length });
  }

  // ---------------- system ----------------
  if (a === "audit") {
    const p = [], w = [];
    if (q.actor) { p.push(q.actor); w.push("actor = $" + p.length); }
    if (q.entity) { p.push(q.entity); w.push("entity = $" + p.length); }
    return ok({ logs: await db.q(`SELECT * FROM audit_logs ${w.length ? "WHERE " + w.join(" AND ") : ""} ORDER BY at DESC LIMIT 500`, p) });
  }
  if (a === "usage") {
    const size = await db.one("SELECT pg_database_size(current_database())::bigint b");
    const counts = await db.one(`SELECT (SELECT count(*) FROM products)::int products, (SELECT count(*) FROM variants)::int variants, (SELECT count(*) FROM orders)::int orders,
      (SELECT count(*) FROM orders WHERE created >= date_trunc('month', now()))::int orders_month, (SELECT count(*) FROM customers)::int customers, (SELECT count(*) FROM inventory_movements)::int movements, (SELECT count(*) FROM audit_logs)::int audit`);
    let repo = null;
    if (process.env.GITHUB_TOKEN) {
      try { const r = await (await fetch("https://api.github.com/repos/elseadymohamed146-spec/sham-fashion", { headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, "User-Agent": "sham-admin" } })).json(); repo = { sizeKB: r.size }; } catch (e) {}
    }
    // استهلاك فعلي من Neon API (لو المفتاح متحط) — مفيش أرقام تقديرية
    let neon = null;
    if (process.env.NEON_API_KEY && process.env.NEON_PROJECT_ID) {
      try {
        const r = await fetch("https://console.neon.tech/api/v2/projects/" + encodeURIComponent(process.env.NEON_PROJECT_ID), { headers: { Authorization: "Bearer " + process.env.NEON_API_KEY, Accept: "application/json" } });
        const pj = r.ok ? (await r.json()).project : null;
        if (pj) neon = { computeSeconds: pj.compute_time_seconds ?? null, activeSeconds: pj.active_time_seconds ?? null, storageBytes: pj.synthetic_storage_size ?? null, periodStart: pj.consumption_period_start ?? null, at: new Date().toISOString() };
        else neon = { error: "HTTP " + r.status };
      } catch (e) { neon = { error: "unreachable" }; }
    }
    let images = null;
    try { const P = await db.one("SELECT count(*)::int n, coalesce(sum(jsonb_array_length(images)), 0)::int imgs FROM products"); images = P.imgs; } catch (e) {}
    return ok({ db: { bytes: Number(size.b), limit: 1024 * 1024 * 1024 }, counts, repo, images, neon, env: db.appEnv(), limits: { repoKB: 1024 * 1024, dbBytes: 1024 * 1024 * 1024, neonComputeHours: 100 } });
  }
  if (a === "backup") {
    const tables = ["products", "variants", "inventory_movements", "customers", "orders", "order_items", "order_history", "returns", "coupons", "reviews", "roles", "audit_logs"];
    const out = { app: "sham-fashion", version: 1, at: new Date().toISOString() };
    for (const t of tables) out[t] = await db.q(`SELECT * FROM ${t}`);
    out.admin_users = await db.q("SELECT email, name, role, extra_perms, active, created FROM admin_users");
    await audit("backup_export", "system", null, null, { tables: tables.length });
    return ok(out);
  }
  return err(404, "unknown");
}
module.exports = vercel(handler);
module.exports.handler = handler;
