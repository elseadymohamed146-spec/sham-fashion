// الدخول، حسابي، الجلسات، محاولات الدخول، المستخدمين والأدوار
const A = require("./_auth");
const db = require("./_pg");
const { vercel, ok, err, clean } = require("./_http");

async function handler(ctx) {
  if (!A.configured()) return err(503, "not_configured");
  if (db.has()) await db.ensure();
  const a = String(ctx.query.a || ""), b = ctx.body || {}, m = ctx.method;

  if (!a && m === "POST") {
    const email = clean(b.email, 120).toLowerCase();
    if (db.has() && !(await db.rate("login:" + ctx.ip, 10, 600))) return err(429, "too_many");
    if (await A.accountLocked(email)) { if (db.has()) await db.q("INSERT INTO login_attempts(email, ip, ok) VALUES ($1, $2, false)", [email, ctx.ip]); return err(429, "too_many"); }
    const user = await A.verify(email, b.password);
    if (db.has()) await db.q("INSERT INTO login_attempts(email, ip, ok) VALUES ($1, $2, $3)", [email, ctx.ip, !!user]);
    if (!user) { await new Promise((r) => setTimeout(r, 1200)); return err(401, "wrong"); }
    const cookie = await A.startSession(ctx, user);
    if (db.has()) await db.audit(user.email, "login", "session", null, null, null, ctx.ip);
    return { status: 200, body: { ok: true }, cookie };
  }

  const me = await A.auth(ctx);
  if (!me) return err(401, "login");
  const actor = me.user.email;

  if (!a && m === "GET") return ok({ user: me.user, sid: me.sid, db: db.has(), github: !!process.env.GITHUB_TOKEN, branch: process.env.VERCEL_GIT_COMMIT_REF || process.env.CF_PAGES_BRANCH || "main", env: db.appEnv(), modules: A.MODULES, actions: A.ACTIONS });
  if (!a && m === "DELETE") {
    if (me.sid) await db.q("DELETE FROM sessions WHERE sid = $1", [me.sid]);
    if (db.has()) await db.audit(actor, "logout", "session", null, null, null, ctx.ip);
    return { status: 200, body: { ok: true }, cookie: A.cookieStr("", 0) };
  }
  if (!db.has()) return err(503, "no_db");

  if (a === "password" && m === "POST") {
    const nw = String(b.next || "");
    const prob = A.pwProblem(nw, actor); if (prob) return err(400, prob);
    if (!(await A.verify(actor, b.current))) return err(401, "wrong");
    if (A.isOwner(me)) await db.q("INSERT INTO meta(key, value) VALUES ('owner_pw', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [await A.hashPw(nw)]);
    else await db.q("UPDATE admin_users SET pw = $2 WHERE email = $1", [actor, await A.hashPw(nw)]);
    await db.q("DELETE FROM sessions WHERE email = $1 AND sid <> $2", [actor, me.sid || ""]);
    await db.audit(actor, "password_change", "user", actor, null, null, ctx.ip);
    return ok();
  }
  if (a === "profile" && m === "POST") { // كل مشرف يعدّل اسمه ورقمه
    if (A.isOwner(me)) await db.q("INSERT INTO meta(key, value) VALUES ('owner_profile', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [{ name: clean(b.name, 60), phone: clean(b.phone, 20) }]);
    else await db.q("UPDATE admin_users SET name = $2, phone = $3 WHERE email = $1", [actor, clean(b.name, 60), clean(b.phone, 20)]);
    return ok();
  }
  if (a === "sessions" && m === "GET") {
    const rows = A.isOwner(me) ? await db.q("SELECT sid, email, created, seen, ua, ip FROM sessions WHERE expires > now() ORDER BY seen DESC")
      : await db.q("SELECT sid, email, created, seen, ua, ip FROM sessions WHERE expires > now() AND email = $1 ORDER BY seen DESC", [actor]);
    return ok({ sessions: rows.map((s) => ({ ...s, current: s.sid === me.sid })) });
  }
  if (a === "revoke" && m === "POST") {
    const cur = me.sid || "", sid = clean(b.sid, 80);
    if (A.isOwner(me)) {
      if (b.all) await db.q("DELETE FROM sessions WHERE sid <> $1", [cur]);
      else await db.q("DELETE FROM sessions WHERE sid = $1 AND sid <> $2", [sid, cur]);
    } else if (b.all) await db.q("DELETE FROM sessions WHERE sid <> $1 AND email = $2", [cur, actor]);
    else await db.q("DELETE FROM sessions WHERE sid = $1 AND sid <> $2 AND email = $3", [sid, cur, actor]);
    await db.audit(actor, "session_revoke", "session", b.all ? "all" : null, null, null, ctx.ip);
    return ok();
  }

  // ---- owner only from here ----
  if (!A.isOwner(me)) return err(403, "owner_only");
  if (a === "attempts" && m === "GET") return ok({ attempts: await db.q("SELECT at, email, ip, ok FROM login_attempts ORDER BY at DESC LIMIT 200") });
  if (a === "users" && m === "GET") {
    return ok({
      users: await db.q("SELECT u.email, u.name, u.role, u.extra_perms, u.active, u.created, r.name AS role_name FROM admin_users u LEFT JOIN roles r ON r.id = u.role ORDER BY u.created"),
      roles: await db.q("SELECT id, name, perms, builtin FROM roles ORDER BY builtin DESC, name")
    });
  }
  if (a === "user" && m === "POST") {
    const email = clean(b.email, 120).toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email === A.ownerEmail()) return err(400, "email");
    const role = await db.one("SELECT id FROM roles WHERE id = $1", [clean(b.role, 40)]);
    if (!role) return err(400, "role");
    const extra = (Array.isArray(b.extra_perms) ? b.extra_perms : []).filter((p) => /^[a-z]+:[a-z]+$/.test(p));
    const old = await db.one("SELECT email, role, extra_perms, active FROM admin_users WHERE email = $1", [email]);
    if (!old || b.password) { const prob = A.pwProblem(b.password, email); if (prob) return err(400, prob); }
    if (old) await db.q("UPDATE admin_users SET name = $2, role = $3, extra_perms = $4, active = $5" + (b.password ? ", pw = $6" : "") + " WHERE email = $1",
      [email, clean(b.name, 60), role.id, extra, b.active !== false].concat(b.password ? [await A.hashPw(b.password)] : []));
    else await db.q("INSERT INTO admin_users(email, name, role, extra_perms, active, pw) VALUES ($1,$2,$3,$4,$5,$6)", [email, clean(b.name, 60), role.id, extra, b.active !== false, await A.hashPw(b.password)]);
    if (b.active === false || b.password) await db.q("DELETE FROM sessions WHERE email = $1", [email]);
    await db.audit(actor, old ? "user_update" : "user_create", "user", email, old, { role: role.id, extra_perms: extra, active: b.active !== false }, ctx.ip);
    return ok();
  }
  if (a === "user" && m === "DELETE") {
    const email = clean(ctx.query.email, 120).toLowerCase();
    await db.q("DELETE FROM admin_users WHERE email = $1", [email]);
    await db.q("DELETE FROM sessions WHERE email = $1", [email]);
    await db.audit(actor, "user_delete", "user", email, null, null, ctx.ip);
    return ok();
  }
  if (a === "role" && m === "POST") {
    const id = clean(b.id, 40).toLowerCase().replace(/[^a-z0-9_]/g, "_") || "custom_" + Date.now().toString(36);
    const perms = (Array.isArray(b.perms) ? b.perms : []).filter((p) => /^[a-z]+:[a-z]+$/.test(p));
    const old = await db.one("SELECT * FROM roles WHERE id = $1", [id]);
    if (old && old.builtin && b.id) { /* الأدوار الجاهزة بتتعدل صلاحياتها عادي */ }
    await db.q("INSERT INTO roles(id, name, perms, builtin) VALUES ($1, $2, $3, false) ON CONFLICT (id) DO UPDATE SET name = excluded.name, perms = excluded.perms", [id, clean(b.name, 60) || id, perms]);
    await db.audit(actor, "role_save", "role", id, old, { perms }, ctx.ip);
    return ok({ id });
  }
  if (a === "role" && m === "DELETE") {
    const id = clean(ctx.query.id, 40);
    const used = await db.one("SELECT count(*)::int n FROM admin_users WHERE role = $1", [id]);
    if (used.n) return err(400, "role_in_use");
    await db.q("DELETE FROM roles WHERE id = $1 AND NOT builtin", [id]);
    await db.audit(actor, "role_delete", "role", id, null, null, ctx.ip);
    return ok();
  }
  return err(404, "unknown");
}
module.exports = vercel(handler);
module.exports.handler = handler;
