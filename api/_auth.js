// أدوات مشتركة للدخول — الإعدادات السرية في Vercel → Settings → Environment Variables:
// ADMIN_EMAIL, ADMIN_PASSWORD, GITHUB_TOKEN
const crypto = require("crypto");
const COOKIE = "sham_admin";
const DAYS = 14;

function configured() {
  return !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && process.env.GITHUB_TOKEN);
}
function key() {
  // المفتاح بيتغير لو الباسورد أو مفتاح GitHub اتغير، فكل الجلسات القديمة تقفل
  return crypto.createHash("sha256").update("sham|" + process.env.ADMIN_PASSWORD + "|" + process.env.GITHUB_TOKEN).digest();
}
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", key()).update(body).digest("base64url");
  return body + "." + mac;
}
function same(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
function readCookie(req) {
  const m = (req.headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}
function session(req) {
  if (!configured()) return null;
  const [body, mac] = readCookie(req).split(".");
  if (!body || !mac) return null;
  const good = crypto.createHmac("sha256", key()).update(body).digest("base64url");
  if (!same(mac, good)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    return p.exp > Date.now() ? p : null;
  } catch (e) { return null; }
}
function setCookie(res, value, maxAge) {
  res.setHeader("Set-Cookie", COOKIE + "=" + encodeURIComponent(value) + "; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=" + maxAge);
}
module.exports = { configured, sign, same, session, setCookie, DAYS };
