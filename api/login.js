const A = require("./_auth");
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "DELETE") { A.setCookie(res, "", 0); return res.status(200).json({ ok: true }); }
  if (req.method === "GET") {
    if (!A.configured()) return res.status(503).json({ error: "not_configured" });
    return A.session(req) ? res.status(200).json({ ok: true }) : res.status(401).json({ error: "login" });
  }
  if (req.method !== "POST") return res.status(405).end();
  if (!A.configured()) return res.status(503).json({ error: "not_configured" });
  let b = req.body || {};
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const okEmail = A.same(String(b.email || "").trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase());
  const okPass = A.same(String(b.password || ""), process.env.ADMIN_PASSWORD);
  if (!(okEmail && okPass)) {
    await new Promise((r) => setTimeout(r, 1200)); // يبطّأ محاولات التخمين
    return res.status(401).json({ error: "wrong" });
  }
  A.setCookie(res, A.sign({ exp: Date.now() + A.DAYS * 864e5 }), A.DAYS * 86400);
  res.status(200).json({ ok: true });
};
