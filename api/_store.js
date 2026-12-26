// بيانات المتجر من ملفات الموقع نفسه + الكوبونات
const STATUSES = ["new", "confirmed", "preparing", "shipped", "onway", "delivered", "cancelled", "returned"];
const CHANNELS = ["website", "facebook", "instagram", "whatsapp", "tiktok", "telegram", "shop", "phone"];
let cache = { t: 0, P: null, S: null };
function parse(txt) { const i = txt.indexOf("="); return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, "")); }
async function catalog(req) {
  if (cache.P && Date.now() - cache.t < 60e3) return cache;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const base = (host && host.startsWith("localhost") ? "http://" : "https://") + host;
  const [p, s] = await Promise.all([fetch(base + "/products.js").then((r) => r.text()), fetch(base + "/config.js").then((r) => r.text())]);
  cache = { t: Date.now(), P: parse(p), S: parse(s) };
  return cache;
}
function couponDiscount(c, sub) {
  if (!c || !c.active) return { ok: false, why: "الكوبون ده مش شغال" };
  if (c.expires && Date.now() > new Date(c.expires + "T23:59:59").getTime()) return { ok: false, why: "الكوبون ده خلص" };
  if (c.maxUses && (c.used || 0) >= c.maxUses) return { ok: false, why: "الكوبون ده اتستخدم للآخر" };
  if (c.minTotal && sub < c.minTotal) return { ok: false, why: "الكوبون ده لطلبات من " + c.minTotal + " ج.م" };
  const d = c.type === "fixed" ? Math.min(sub, Number(c.value) || 0) : Math.round(sub * Math.min(100, Number(c.value) || 0) / 100);
  return { ok: true, discount: d, freeShipping: !!c.freeShipping };
}
module.exports = { STATUSES, CHANNELS, catalog, couponDiscount };
