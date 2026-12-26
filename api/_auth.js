// الدخول والجلسات والصلاحيات (RBAC على السيرفر)
// متغيرات البيئة: ADMIN_EMAIL + ADMIN_PASSWORD (المالك)، GITHUB_TOKEN (نشر الملفات الثابتة)، DATABASE_URL (Neon)
const crypto = require("crypto");
const db = require("./_pg");
const COOKIE = "sham_admin", DAYS = 14;
const MODULES = ["dashboard", "orders", "returns", "collections", "inventory", "catalog", "customers", "marketing", "shipping", "content", "reports"];
const ACTIONS = ["view", "edit", "export", "approve", "publish"];

const configured = () => !!(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
const key = () => crypto.createHash("sha256").update("sham|" + process.env.ADMIN_PASSWORD + "|" + (process.env.DATABASE_URL || "") + "|" + (process.env.GITHUB_TOKEN || "")).digest();
const mac = (s) => crypto.createHmac("sha256", key()).update(s).digest("base64url");
function same(a, b) { const x = crypto.createHash("sha256").update(String(a)).digest(), y = crypto.createHash("sha256").update(String(b)).digest(); return crypto.timingSafeEqual(x, y); }
function hashPw(pw, salt) { salt = salt || crypto.randomBytes(16).toString("hex"); return { salt, hash: crypto.scryptSync(String(pw), salt, 64).toString("hex") }; }
const checkPw = (pw, rec) => !!(rec && rec.salt) && same(hashPw(pw, rec.salt).hash, rec.hash);
const ownerEmail = () => process.env.ADMIN_EMAIL.trim().toLowerCase();
const cookieStr = (v, age) => COOKIE + "=" + encodeURIComponent(v) + "; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=" + age;
const ownerUser = () => ({ email: ownerEmail(), name: "المالك", role: "owner", roleName: "المالك", perms: ["*"] });

async function staffUser(email) {
  const u = await db.one("SELECT u.*, r.name AS role_name, r.perms AS role_perms FROM admin_users u LEFT JOIN roles r ON r.id = u.role WHERE u.email = $1", [email]);
  if (!u || !u.active) return null;
  const perms = [...new Set([...(u.role_perms || []), ...(u.extra_perms || [])])];
  return { email, name: u.name || email, role: u.role, roleName: u.role_name || u.role, perms, pw: u.pw };
}

async function verify(email, password) {
  email = String(email || "").trim().toLowerCase();
  if (same(email, ownerEmail())) {
    const over = db.has() ? await db.one("SELECT value FROM meta WHERE key = 'owner_pw'") : null;
    return (over ? checkPw(password, over.value) : same(String(password || ""), process.env.ADMIN_PASSWORD)) ? ownerUser() : null;
  }
  if (!db.has()) return null;
  const u = await staffUser(email);
  return u && checkPw(password, u.pw) ? (delete u.pw, u) : null;
}

async function startSession(ctx, user) {
  if (db.has()) {
    const sid = crypto.randomBytes(24).toString("base64url");
    await db.q("INSERT INTO sessions(sid, email, expires, ua, ip) VALUES ($1, $2, now() + make_interval(days => $3), $4, $5)", [sid, user.email, DAYS, String(ctx.headers["user-agent"] || "").slice(0, 200), ctx.ip]);
    return cookieStr("d." + sid + "." + mac("d." + sid), DAYS * 86400);
  }
  const body = Buffer.from(JSON.stringify({ exp: Date.now() + DAYS * 864e5 })).toString("base64url");
  return cookieStr("s." + body + "." + mac("s." + body), DAYS * 86400);
}

// ctx → {user, sid} or null
async function auth(ctx) {
  if (!configured()) return null;
  const [kind, val, sig] = ctx.cookie(COOKIE).split(".");
  if (!kind || !val || !sig || !same(sig, mac(kind + "." + val))) return null;
  if (kind === "s") { try { const p = JSON.parse(Buffer.from(val, "base64url").toString()); return p.exp > Date.now() ? { user: ownerUser(), sid: null } : null; } catch (e) { return null; } }
  if (kind !== "d" || !db.has()) return null;
  const s = await db.one("SELECT * FROM sessions WHERE sid = $1 AND expires > now()", [val]);
  if (!s) return null;
  const user = s.email === ownerEmail() ? ownerUser() : await staffUser(s.email);
  if (!user) return null;
  delete user.pw;
  if (Date.now() - new Date(s.seen).getTime() > 5 * 60e3) await db.q("UPDATE sessions SET seen = now(), ip = $2 WHERE sid = $1", [val, ctx.ip]);
  return { user, sid: val };
}
const can = (a, perm) => !!a && (a.user.perms.includes("*") || a.user.perms.includes(perm));
const isOwner = (a) => !!a && a.user.role === "owner";

module.exports = { configured, same, hashPw, checkPw, verify, startSession, auth, can, isOwner, ownerEmail, cookieStr, MODULES, ACTIONS, DAYS };
