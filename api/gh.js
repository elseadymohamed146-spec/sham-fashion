// وسيط بين لوحة التحكم وGitHub — مفتاح GitHub بيفضل هنا على السيرفر ومايوصلش للمتصفح
const A = require("./_auth");
const REPO = "https://api.github.com/repos/elseadymohamed146-spec/sham-fashion";
const ALLOWED = /^(|\/contents\/[^?#]*|\/git\/(ref|refs)\/heads\/main|\/git\/(commits|trees|blobs)(\/[0-9a-f]{40})?)$/;
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!A.configured()) return res.status(503).json({ message: "not_configured" });
  if (!A.session(req)) return res.status(401).json({ message: "login" });
  const p = String(req.query.p || "");
  const path = p.split("?")[0];
  if (!ALLOWED.test(path) || path.includes("..")) return res.status(400).json({ message: "path not allowed" });
  if (!["GET", "POST", "PATCH"].includes(req.method)) return res.status(405).end();
  const r = await fetch(REPO + p, {
    method: req.method,
    headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "sham-admin", ...(req.method !== "GET" ? { "Content-Type": "application/json" } : {}) },
    body: req.method === "GET" ? undefined : (typeof req.body === "string" ? req.body : JSON.stringify(req.body || {}))
  });
  res.status(r.status).setHeader("Content-Type", "application/json");
  res.send(await r.text());
};
