// الكتالوج من قاعدة البيانات + إعدادات المتجر الثابتة + أكواد SKU ثابتة لكل لون ومقاس
const db = require("./_pg");
let cfgCache = { t: 0, S: null };

function parseData(txt) { const i = txt.indexOf("="); return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, "")); }
function baseUrl(ctx) { const h = ctx.headers["x-forwarded-host"] || ctx.headers.host || ""; return (/^(localhost|127\.)/.test(h) ? "http://" : "https://") + h; }
async function staticFile(ctx, name) { return parseData(await (await fetch(baseUrl(ctx) + "/" + name)).text()); }
async function config(ctx) {
  if (cfgCache.S && Date.now() - cfgCache.t < 60e3) return cfgCache.S;
  cfgCache = { t: Date.now(), S: await staticFile(ctx, "config.js") };
  return cfgCache.S;
}
// FNV-1a 32-bit على UTF-8 — ثابت ومتاح على أي منصة (6 حروف hex)
function h4(s) {
  if (!s) return "00";
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(String(s))) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0").slice(0, 6).toUpperCase();
}
const skuOf = (pid, color, size) => String(pid).toUpperCase() + "-" + h4(color) + "-" + h4(size);
const rowToProduct = (r) => ({
  id: r.id, code: r.code || "", name: r.name, type: r.type, colors: r.colors || [], price: db.num(r.price), comparePrice: db.num(r.compare_price),
  note: r.note || "", images: r.images || [], image: (r.images || [])[0] || "", image2: (r.images || [])[1] || "", video: r.video || "",
  attrs: r.attrs || {}, isNew: !!r.is_new, soldOut: !!r.sold_out, hidden: !!r.hidden, freeSize: !!r.free_size, archived: !!r.archived, sort: r.sort, updated: r.updated
});
function sizesFor(p, S) {
  if (p.freeSize) return ["فري سايز"];
  if (p.type === "أطفالي") return [""];
  return (S.sizes && S.sizes.length ? S.sizes : [""]);
}
// كل تركيبات اللون × المقاس للمنتج (بتتعمل في قاعدة البيانات لو مش موجودة، ومن غير مخزون متابع)
async function syncVariants(p, S) {
  const colors = p.colors && p.colors.length ? p.colors : [""];
  const rows = [];
  for (const c of colors) for (const s of sizesFor(p, S)) rows.push([skuOf(p.id, c, s), p.id, c, s]);
  for (const r of rows) await db.q("INSERT INTO variants(sku, product_id, color, size) VALUES ($1,$2,$3,$4) ON CONFLICT (sku) DO UPDATE SET active = true", r);
  const skus = rows.map((r) => r[0]);
  await db.q("UPDATE variants SET active = false WHERE product_id = $1 AND NOT (sku = ANY($2::text[]))", [p.id, "{" + skus.map((s) => '"' + s + '"').join(",") + "}"]);
  return skus.length;
}
module.exports = { config, staticFile, skuOf, rowToProduct, sizesFor, syncVariants, parseData };
