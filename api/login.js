// الدخول، حسابي، الجلسات، المشرفين
const A = require("./_auth");
const db = require("./_db");
const ok = (res, o) => res.status(200).json(o || { ok: true });
const no = (res, c, m) => res.status(c).json({ error: m });

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (!A.configured()) return no(res, 503, "not_configured");
    const a = String(req.query.a || "");
    const b = A.body(req);

    if (!a && req.method === "POST") {
      if (db.has() && !(await db.rate("login:" + A.ip(req), 10, 600))) return no(res, 429, "too_many");
      const user = await A.verify(b.email, b.password);
      if (!user) { await new Promise((r) => setTimeout(r, 1200)); return no(res, 401, "wrong"); }
      await A.startSession(req, res, user);
      return ok(res);
    }

    const me = await A.auth(req);
    if (!me) return no(res, 401, "login");

    if (!a && req.method === "GET") return ok(res, { user: me.user, sid: me.sid, db: db.has(), github: !!process.env.GITHUB_TOKEN, perms: A.PERMS, branch: process.env.VERCEL_GIT_COMMIT_REF || "main" });
    if (!a && req.method === "DELETE") { if (me.sid) await A.endSession(me.sid); A.setCookie(res, "", 0); return ok(res); }

    if (!db.has()) return no(res, 503, "no_db");

    if (a === "password" && req.method === "POST") {
      const nw = String(b.next || "");
      if (nw.length < 10) return no(res, 400, "short");
      const cur = await A.verify(me.user.email, b.current);
      if (!cur) return no(res, 401, "wrong");
      if (me.user.role === "owner") await db.setJ("owner:pass", A.hashPw(nw));
      else { const users = await db.hgetallJ("users"); const u = users[me.user.email]; u.pw = A.hashPw(nw); await db.cmd("HSET", "users", me.user.email, JSON.stringify(u)); }
      // اقفل كل الجلسات التانية لنفس الحساب
      for (const s of await A.listSessions()) if (s.email === me.user.email && s.sid !== me.sid) await A.endSession(s.sid);
      return ok(res);
    }
    if (a === "sessions" && req.method === "GET") {
      let list = await A.listSessions();
      if (me.user.role !== "owner") list = list.filter((s) => s.email === me.user.email);
      return ok(res, { sessions: list.map((s) => ({ ...s, current: s.sid === me.sid })) });
    }
    if (a === "revoke" && req.method === "POST") {
      const list = await A.listSessions();
      const mine = (s) => me.user.role === "owner" || s.email === me.user.email;
      for (const s of list) if (mine(s) && s.sid !== me.sid && (b.all || s.sid === b.sid)) await A.endSession(s.sid);
      return ok(res);
    }

    if (me.user.role !== "owner") return no(res, 403, "owner_only");
    if (a === "users" && req.method === "GET") {
      const users = await db.hgetallJ("users");
      return ok(res, { users: Object.entries(users).map(([email, u]) => ({ email, name: u.name, perms: u.perms, active: u.active, created: u.created })) });
    }
    if (a === "user" && req.method === "POST") {
      const email = String(b.email || "").trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email === A.ownerEmail()) return no(res, 400, "email");
      const users = await db.hgetallJ("users");
      const u = users[email] || { created: Date.now() };
      if (!users[email] && String(b.password || "").length < 10) return no(res, 400, "short");
      if (b.password) { if (String(b.password).length < 10) return no(res, 400, "short"); u.pw = A.hashPw(b.password); }
      u.name = String(b.name || "").slice(0, 60); u.perms = (b.perms || []).filter((p) => A.PERMS.includes(p)); u.active = b.active !== false;
      await db.cmd("HSET", "users", email, JSON.stringify(u));
      if (!u.active || b.password) for (const s of await A.listSessions()) if (s.email === email) await A.endSession(s.sid);
      return ok(res);
    }
    if (a === "user" && req.method === "DELETE") {
      const email = String(req.query.email || "").toLowerCase();
      await db.cmd("HDEL", "users", email);
      for (const s of await A.listSessions()) if (s.email === email) await A.endSession(s.sid);
      return ok(res);
    }
    return no(res, 404, "unknown");
  } catch (e) { return no(res, 500, String(e.message || e)); }
};
