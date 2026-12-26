// غلاف محايد: كل API بيكتب handler(ctx) → {status, body, headers, cookie}.
// ده بيخلي النقل لـ Cloudflare Workers أو أي منصة تانية تغيير غلاف بس، مش إعادة كتابة.
function ctxFromNode(req) {
  let body = req.body || {};
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  return {
    method: req.method, query: req.query || {}, body, headers: req.headers || {},
    ip: String(req.headers["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "").split(",")[0].trim(),
    cookie: (name) => { const m = (req.headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)")); return m ? decodeURIComponent(m[1]) : ""; }
  };
}
// أي فشل في قاعدة البيانات أو تجاوز حدود الخطة بيرجع 503 واضح — والواجهة بتحتفظ بالسلة وبتعيد بنفس مفتاح الطلب
function errorOut(e) {
  const m = String((e && e.message) || e);
  if (e && e.code === "DB_ENV_MISMATCH") return { status: 503, body: { error: "db_env_mismatch" } };
  if (/fetch failed|ECONN|ETIMEDOUT|timeout|quota|exceeded|too many connections|compute time|Control plane|endpoint is disabled|Couldn't connect|terminating connection|Error connecting to database|Network connection lost|Server error \(HTTP status 5|network error|socket hang up/i.test(m)) return { status: 503, body: { error: "db_unavailable" } };
  return { status: 500, body: { error: "server_error" } };
}
// لو الجداول مش موجودة (قاعدة اتبدلت/اترجعت)، q() بيصفّر حالة الترحيل — نعيد الطلب مرة واحدة بعد الترحيل
async function run(handler, ctx) {
  try { return await handler(ctx); }
  catch (e) { if (e && (e.code === "42P01" || /relation "[^"]+" does not exist/.test(e.message || ""))) return await handler(ctx); throw e; }
}
const vercel = (handler) => async (req, res) => {
  let out;
  try { out = await run(handler, ctxFromNode(req)); }
  catch (e) { console.error(e); out = errorOut(e); }
  res.setHeader("Cache-Control", (out.headers && out.headers["Cache-Control"]) || "no-store");
  for (const [k, v] of Object.entries(out.headers || {})) if (k !== "Cache-Control") res.setHeader(k, v);
  if (out.cookie) res.setHeader("Set-Cookie", out.cookie);
  res.status(out.status || 200).json(out.body ?? {});
};
const ok = (body, headers) => ({ status: 200, body: body || { ok: true }, headers });
const err = (status, error, extra) => ({ status, body: { error, ...(extra || {}) } });
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
module.exports = { vercel, ok, err, clean, errorOut, run };
