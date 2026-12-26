// الدخول والجلسات والصلاحيات (RBAC على السيرفر) — WebCrypto بس، فبيشتغل زي ما هو على Vercel وCloudflare Workers
// متغيرات البيئة: ADMIN_EMAIL + ADMIN_PASSWORD (المالك)، SESSION_SECRET (اختياري، يُفضّل)، DATABASE_URL، GITHUB_TOKEN
// OWASP: bcrypt (cost 12) بيتحسب جوه Postgres (pgcrypto) — قوي ومش بيستهلك وقت معالجة الـ Worker.
// الجلسة: معرّف عشوائي 256 بت، متخزن في القاعدة كـ SHA-256 بس، مهلة خمول 12 ساعة وحد أقصى 14 يوم.
const db = require("./_pg");
const COOKIE = "sham_admin", DAYS = 14, IDLE_HOURS = 12, BCRYPT_COST = 12;
const MODULES = ["dashboard", "orders", "returns", "collections", "inventory", "catalog", "customers", "marketing", "shipping", "content", "reports"];
const ACTIONS = ["view", "edit", "export", "approve", "publish"];
const enc = new TextEncoder();
const subtle = () => globalThis.crypto.subtle;
const env = (k) => (globalThis.process && process.env ? process.env[k] : undefined);

const b64u = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const hex = (bytes) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => new Uint8Array(await subtle().digest("SHA-256", enc.encode(String(s))));
const randomId = () => { const a = new Uint8Array(32); globalThis.crypto.getRandomValues(a); return b64u(a); };
async function same(a, b) { // مقارنة ثابتة الزمن
  const [x, y] = await Promise.all([sha256(a), sha256(b)]); let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}
let keyCache = null;
async function hmacKey() {
  const secret = env("SESSION_SECRET") || "sham|" + env("ADMIN_PASSWORD") + "|" + (env("DATABASE_URL") || "") + "|" + (env("GITHUB_TOKEN") || "");
  if (keyCache && keyCache.s === secret) return keyCache.k;
  const k = await subtle().importKey("raw", await sha256(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  keyCache = { s: secret, k };
  return k;
}
const mac = async (s) => b64u(await subtle().sign("HMAC", await hmacKey(), enc.encode(s)));

const configured = () => !!(env("ADMIN_EMAIL") && env("ADMIN_PASSWORD"));
const ownerEmail = () => env("ADMIN_EMAIL").trim().toLowerCase();
const cookieStr = (v, age) => COOKIE + "=" + encodeURIComponent(v) + "; Path=/api; HttpOnly; Secure; SameSite=Strict; Max-Age=" + age;
const ownerUser = () => ({ email: ownerEmail(), name: "المالك", role: "owner", roleName: "المالك", perms: ["*"] });

// سياسة الباسورد (OWASP ASVS): 10–64 حرف، مش من الشائعة، ومش فيها الإيميل
const COMMON = ["password", "12345678", "123456789", "1234567890", "qwerty", "iloveyou", "admin123", "password1", "11111111", "00000000", "sham", "shamfashion", "abc12345"];
function pwProblem(pw, email) {
  pw = String(pw || "");
  if (pw.length < 10) return "short";
  if (pw.length > 64) return "long";
  const low = pw.toLowerCase();
  if (COMMON.some((c) => low.includes(c)) || /^(.)\1+$/.test(pw)) return "weak";
  const local = String(email || "").split("@")[0].toLowerCase();
  if (local.length >= 4 && low.includes(local)) return "weak";
  return null;
}
async function hashPw(pw) { return { alg: "bcrypt", hash: (await db.one("SELECT crypt($1, gen_salt('bf', $2)) AS h", [String(pw), BCRYPT_COST])).h }; }
async function checkPw(pw, rec) {
  if (!rec || rec.alg !== "bcrypt" || !rec.hash) return false;
  return !!(await db.one("SELECT crypt($1, $2) = $2 AS ok", [String(pw).slice(0, 72), rec.hash])).ok;
}

async function staffUser(email) {
  const u = await db.one("SELECT u.*, r.name AS role_name, r.perms AS role_perms FROM admin_users u LEFT JOIN roles r ON r.id = u.role WHERE u.email = $1", [email]);
  if (!u || !u.active) return null;
  const perms = [...new Set([...(u.role_perms || []), ...(u.extra_perms || [])])];
  return { email, name: u.name || email, role: u.role, roleName: u.role_name || u.role, perms, pw: u.pw };
}
async function verify(email, password) {
  email = String(email || "").trim().toLowerCase();
  password = String(password || "").slice(0, 128);
  if (await same(email, ownerEmail())) {
    const over = db.has() ? await db.one("SELECT value FROM meta WHERE key = 'owner_pw'") : null;
    return (over ? await checkPw(password, over.value) : await same(password, env("ADMIN_PASSWORD"))) ? ownerUser() : null;
  }
  if (!db.has()) return null;
  const u = await staffUser(email);
  if (!u) { await db.one("SELECT crypt('x', gen_salt('bf', $1)) AS h", [BCRYPT_COST]); return null; } // نفس الوقت تقريباً عشان مايتعرفش الإيميل موجود ولا لأ
  return (await checkPw(password, u.pw)) ? (delete u.pw, u) : null;
}
// قفل مؤقت للحساب بعد 5 محاولات غلط في 15 دقيقة (فوق حد الـ IP)
async function accountLocked(email) {
  if (!db.has()) return false;
  const r = await db.one("SELECT count(*)::int n FROM login_attempts WHERE email = $1 AND NOT ok AND at > now() - interval '15 minutes'", [String(email || "").trim().toLowerCase()]);
  return r.n >= 5;
}

async function startSession(ctx, user) {
  if (db.has()) {
    const sid = randomId();
    await db.q("INSERT INTO sessions(sid, email, expires, ua, ip) VALUES ($1, $2, now() + make_interval(days => $3), $4, $5)", [hex(await sha256(sid)), user.email, DAYS, String(ctx.headers["user-agent"] || "").slice(0, 200), ctx.ip]);
    return cookieStr("d." + sid + "." + (await mac("d." + sid)), DAYS * 86400);
  }
  const body = b64u(enc.encode(JSON.stringify({ exp: Date.now() + IDLE_HOURS * 36e5 })));
  return cookieStr("s." + body + "." + (await mac("s." + body)), IDLE_HOURS * 3600);
}
// ctx → {user, sid(hashed)} or null
async function auth(ctx) {
  if (!configured()) return null;
  const [kind, val, sig] = ctx.cookie(COOKIE).split(".");
  if (!kind || !val || !sig || !(await same(sig, await mac(kind + "." + val)))) return null;
  if (kind === "s") {
    try { const p = JSON.parse(atob(val.replace(/-/g, "+").replace(/_/g, "/"))); return p.exp > Date.now() ? { user: ownerUser(), sid: null } : null; } catch (e) { return null; }
  }
  if (kind !== "d" || !db.has()) return null;
  const hid = hex(await sha256(val));
  const s = await db.one("SELECT * FROM sessions WHERE sid = $1 AND expires > now() AND seen > now() - make_interval(hours => $2)", [hid, IDLE_HOURS]);
  if (!s) return null;
  const user = s.email === ownerEmail() ? ownerUser() : await staffUser(s.email);
  if (!user) return null;
  delete user.pw;
  if (Date.now() - new Date(s.seen).getTime() > 5 * 60e3) await db.q("UPDATE sessions SET seen = now(), ip = $2 WHERE sid = $1", [hid, ctx.ip]);
  return { user, sid: hid };
}
const can = (a, perm) => !!a && (a.user.perms.includes("*") || a.user.perms.includes(perm));
const isOwner = (a) => !!a && a.user.role === "owner";

module.exports = { configured, same, pwProblem, hashPw, checkPw, verify, accountLocked, startSession, auth, can, isOwner, ownerEmail, cookieStr, sha256, hex, MODULES, ACTIONS, DAYS, IDLE_HOURS };
