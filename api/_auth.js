// الدخول والجلسات والصلاحيات
// متغيرات Vercel: ADMIN_EMAIL + ADMIN_PASSWORD (المالك)، GITHUB_TOKEN (تعديل محتوى الموقع)
const crypto = require("crypto");
const db = require("./_db");
const COOKIE = "sham_admin";
const DAYS = 14;
const PERMS = ["dashboard", "orders", "catalog", "customers", "marketing", "shipping", "content", "advanced"];

const configured = () => !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
const key = () => crypto.createHash("sha256").update("sham|" + process.env.ADMIN_PASSWORD + "|" + (process.env.GITHUB_TOKEN || "")).digest();
const mac = (s) => crypto.createHmac("sha256", key()).update(s).digest("base64url");
function same(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest(), y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
function hashPw(pw, salt) { salt = salt || crypto.randomBytes(16).toString("hex"); return { salt, hash: crypto.scryptSync(String(pw), salt, 64).toString("hex") }; }
const checkPw = (pw, rec) => !!rec && same(hashPw(pw, rec.salt).hash, rec.hash);
const ownerEmail = () => process.env.ADMIN_EMAIL.trim().toLowerCase();
const ip = (req) => String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].trim();

function readCookie(req) {
  const m = (req.headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}
function setCookie(res, value, maxAge) {
  res.setHeader("Set-Cookie", COOKIE + "=" + encodeURIComponent(value) + "; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=" + maxAge);
}
function ownerUser() { return { email: ownerEmail(), name: "المالك", role: "owner", perms: PERMS.concat(["users"]) }; }

// email+password → user or null
async function verify(email, password) {
  email = String(email || "").trim().toLowerCase();
  if (same(email, ownerEmail())) {
    const over = db.has() ? await db.getJ("owner:pass") : null;
    const ok = over ? checkPw(password, over) : same(String(password || ""), process.env.ADMIN_PASSWORD);
    return ok ? ownerUser() : null;
  }
  if (!db.has()) return null;
  const users = await db.hgetallJ("users");
  const u = users[email];
  if (!u || !u.active || !checkPw(password, u.pw)) return null;
  return { email, name: u.name || email, role: "staff", perms: (u.perms || []).filter((p) => PERMS.includes(p)) };
}

async function startSession(req, res, user) {
  if (db.has()) {
    const sid = crypto.randomBytes(24).toString("base64url");
    const s = { sid, email: user.email, created: Date.now(), seen: Date.now(), ua: String(req.headers["user-agent"] || "").slice(0, 160), ip: ip(req) };
    await db.setJ("session:" + sid, s, DAYS * 86400);
    await db.cmd("ZADD", "sessions", String(s.created), sid);
    setCookie(res, "d." + sid + "." + mac("d." + sid), DAYS * 86400);
  } else {
    const body = Buffer.from(JSON.stringify({ exp: Date.now() + DAYS * 864e5 })).toString("base64url");
    setCookie(res, "s." + body + "." + mac("s." + body), DAYS * 86400);
  }
}

// request → {user, sid} or null
async function auth(req) {
  if (!configured()) return null;
  const [kind, val, sig] = readCookie(req).split(".");
  if (!kind || !val || !sig || !same(sig, mac(kind + "." + val))) return null;
  if (kind === "s") {
    try { const p = JSON.parse(Buffer.from(val, "base64url").toString()); return p.exp > Date.now() ? { user: ownerUser(), sid: null } : null; } catch (e) { return null; }
  }
  if (kind !== "d" || !db.has()) return null;
  const s = await db.getJ("session:" + val);
  if (!s) return null;
  let user;
  if (s.email === ownerEmail()) user = ownerUser();
  else {
    const u = (await db.hgetallJ("users"))[s.email];
    if (!u || !u.active) return null;
    user = { email: s.email, name: u.name || s.email, role: "staff", perms: (u.perms || []).filter((p) => PERMS.includes(p)) };
  }
  if (Date.now() - s.seen > 5 * 60e3) { s.seen = Date.now(); s.ip = ip(req); await db.setJ("session:" + val, s, DAYS * 86400); }
  return { user, sid: val };
}
const can = (a, perm) => !!a && (a.user.role === "owner" || a.user.perms.includes(perm));

async function listSessions() {
  const ids = (await db.cmd("ZREVRANGE", "sessions", "0", "-1")) || [];
  const recs = await db.mgetJ(ids.map((i) => "session:" + i));
  const dead = ids.filter((_, i) => !recs[i]);
  if (dead.length) await db.cmd("ZREM", "sessions", ...dead);
  return recs.filter(Boolean);
}
async function endSession(sid) { await db.cmd("DEL", "session:" + sid); await db.cmd("ZREM", "sessions", sid); }

function body(req) { let b = req.body || {}; if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b; }

module.exports = { configured, same, hashPw, checkPw, verify, startSession, auth, can, listSessions, endSession, setCookie, ownerEmail, ip, body, PERMS, DAYS };
