// وسيط بين لوحة التحكم وGitHub — مفتاح GitHub بيفضل هنا على السيرفر ومايوصلش للمتصفح
const A = require("./_auth");
const REPO = "https://api.github.com/repos/elseadymohamed146-spec/sham-fashion";
// بيعدّل الفرع اللي النسخة دي متنشرة منه (main = الموقع الأساسي، dev = نسخة التجربة)
const BRANCH = () => (process.env.VERCEL_GIT_COMMIT_REF || "main").replace(/[^A-Za-z0-9._\/-]/g, "");
const allowed = (path) => path === "" || /^\/contents\/[^?#]*$/.test(path) || /^\/git\/(commits|trees|blobs)(\/[0-9a-f]{40})?$/.test(path) || path === "/git/ref/heads/" + BRANCH() || path === "/git/refs/heads/" + BRANCH();
const WRITE_PERMS = ["catalog", "content", "shipping", "advanced"];
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!A.configured()) return res.status(503).json({ message: "not_configured" });
  if (!process.env.GITHUB_TOKEN) return res.status(503).json({ message: "no_github" });
  const me = await A.auth(req);
  if (!me) return res.status(401).json({ message: "login" });
  if (req.method !== "GET" && !WRITE_PERMS.some((p) => A.can(me, p))) return res.status(403).json({ message: "no_permission" });
  const p = String(req.query.p || "");
  const path = p.split("?")[0];
  const q = p.split("?")[1] || "";
  if (!allowed(path) || path.includes("..") || (q && !q.split("&").every((kv) => kv === "ref=" + BRANCH() || /^t=\d+$/.test(kv)))) return res.status(400).json({ message: "path not allowed" });
  if (!["GET", "POST", "PATCH"].includes(req.method)) return res.status(405).end();
  const r = await fetch(REPO + p, {
    method: req.method,
    headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "sham-admin", ...(req.method !== "GET" ? { "Content-Type": "application/json" } : {}) },
    body: req.method === "GET" ? undefined : (typeof req.body === "string" ? req.body : JSON.stringify(req.body || {}))
  });
  res.status(r.status).setHeader("Content-Type", "application/json");
  res.send(await r.text());
};
