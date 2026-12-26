// حالات الطلب والانتقالات المسموحة وتأثيرها على المخزون والتحصيل
const db = require("./_pg");
const STATUSES = ["new", "pending", "confirmed", "preparing", "ready", "shipped", "transit", "delivered", "cancelled", "failed", "returned", "exchange"];
const FLOW = {
  new: ["pending", "confirmed", "cancelled"],
  pending: ["confirmed", "cancelled"],
  confirmed: ["preparing", "ready", "shipped", "cancelled"],
  preparing: ["ready", "shipped", "cancelled"],
  ready: ["shipped", "cancelled"],
  shipped: ["transit", "delivered", "failed"],
  transit: ["delivered", "failed"],
  failed: ["shipped", "returned", "cancelled"],
  delivered: ["returned", "exchange"],
  exchange: ["delivered", "returned"],
  returned: [],
  cancelled: []
};

async function changeStatus(id, to, actor, extra) {
  extra = extra || {};
  const o = await db.one("SELECT * FROM orders WHERE id = $1", [id]);
  if (!o) throw Object.assign(new Error("not_found"), { status: 404 });
  if (o.status === to) return o;
  if (!(FLOW[o.status] || []).includes(to)) throw Object.assign(new Error("bad_transition"), { status: 400, from: o.status, to });
  if (to === "cancelled" && !extra.reason) throw Object.assign(new Error("reason_required"), { status: 400 });
  if (["confirmed", "preparing", "ready"].includes(to)) await db.q("SELECT order_stock($1, 'fix', $2)", [id, actor]);
  if (to === "shipped") { await db.q("SELECT order_stock($1, 'deduct', $2)", [id, actor]); await db.q("UPDATE orders SET shipped_at = coalesce(shipped_at, now()) WHERE id = $1", [id]); }
  if (to === "delivered") await db.q("UPDATE orders SET delivered_at = now(), collected_amount = CASE WHEN collected_amount = 0 THEN coalesce(cod_amount, 0) ELSE collected_amount END, collected_at = CASE WHEN coalesce(cod_amount,0) > 0 AND collected_at IS NULL THEN now() ELSE collected_at END WHERE id = $1", [id]);
  if (to === "cancelled") {
    if (["held", "fixed"].includes(o.reservation)) await db.q("SELECT order_stock($1, 'release', $2)", [id, actor]);
    else if (o.reservation === "deducted") await db.q("SELECT order_stock($1, 'restock', $2)", [id, actor]);
    await db.q("UPDATE orders SET cancel_reason = $2 WHERE id = $1", [id, extra.reason]);
  }
  if (["returned", "exchange"].includes(to) || (to === "failed")) {
    const has = await db.one("SELECT id FROM returns WHERE order_id = $1 AND status NOT IN ('closed','rejected')", [id]);
    if (!has && to !== "failed") {
      const items = await db.q("SELECT product_id, sku, name, color, size, qty, price FROM order_items WHERE order_id = $1", [id]);
      await db.q("INSERT INTO returns(order_id, type, items, reason, history) VALUES ($1, $2, $3, $4, $5)",
        [id, to === "exchange" ? "exchange" : o.status === "failed" ? "failed_delivery" : "return", items, extra.reason || null, [{ at: new Date().toISOString(), status: "requested", by: actor }]]);
    }
  }
  await db.q("UPDATE orders SET status = $2, updated = now() WHERE id = $1", [id, to]);
  await db.q("INSERT INTO order_history(order_id, status, actor, note) VALUES ($1, $2, $3, $4)", [id, to, actor, extra.reason || extra.note || null]);
  return db.one("SELECT * FROM orders WHERE id = $1", [id]);
}

function shape(o, items, history) {
  const n = db.num;
  return {
    id: String(o.id), created: o.created, updated: o.updated, status: o.status, channel: o.channel, customer: o.customer || {},
    sub: n(o.sub), discount: n(o.discount), coupon: o.coupon, shipping: n(o.shipping), total: n(o.total), hasAsk: !!o.has_ask, pay: o.pay_method,
    reservation: o.reservation, company: o.company, tracking: o.tracking, shippedAt: o.shipped_at, deliveredAt: o.delivered_at,
    cod: n(o.cod_amount) || 0, collected: n(o.collected_amount) || 0, collectedAt: o.collected_at, remitted: n(o.remitted_amount) || 0, remittedAt: o.remitted_at,
    courierFee: n(o.courier_fee) || 0, returnFee: n(o.return_fee) || 0, cancelReason: o.cancel_reason, note: o.note, waOpenedAt: o.wa_opened_at, externalRef: o.external_ref,
    items: (items || []).map((i) => ({ id: i.id, productId: i.product_id, sku: i.sku, type: i.ptype, name: i.name, code: i.code, image: i.image, color: i.color, size: i.size, age: i.age, qty: Number(i.qty), price: n(i.price) })),
    history: (history || []).map((h) => ({ at: h.at, status: h.status, by: h.actor, note: h.note }))
  };
}
async function full(id) {
  const o = await db.one("SELECT * FROM orders WHERE id = $1", [id]);
  if (!o) return null;
  return shape(o, await db.q("SELECT * FROM order_items WHERE order_id = $1 ORDER BY id", [id]), await db.q("SELECT * FROM order_history WHERE order_id = $1 ORDER BY at, id", [id]));
}
module.exports = { STATUSES, FLOW, changeStatus, shape, full };
