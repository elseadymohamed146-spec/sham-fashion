// وسيط بين لوحة التحكم وGitHub لنشر الملفات الثابتة (الصور، config.js) — المفتاح بيفضل على السيرفر
const A = require("./_auth");
const db = require("./_pg");
const { vercel, err } = require("./_http");
const REPO = "https://api.github.com/repos/elseadymohamed146-spec/sham-fashion";
const BRANCH = () => (process.env.VERCEL_GIT_COMMIT_REF || process.env.CF_PAGES_BRANCH || "main").replace(/[^A-Za-z0-9._\/-]/g, "");
const allowed = (path) => path === "" || /^\/contents\/[^?#]*$/.test(path) || /^\/git\/(commits|trees|blobs)(\/[0-9a-f]{40})?$/.test(path) || path === "/git/ref/heads/" + BRANCH() || path === "/git/refs/heads/" + BRANCH();
async function handler(ctx) {
  if (!A.configured()) return err(503, "not_configured");
  if (!process.env.GITHUB_TOKEN) return err(503, "no_github");
  if (db.has()) await db.ensure();
  const me = await A.auth(ctx);
  if (!me) return err(401, "login");
  if (ctx.method !== "GET" && !["catalog:publish", "content:publish", "content:edit", "catalog:edit", "shipping:edit"].some((p) => A.can(me, p))) return err(403, "no_permission");
  const p = String(ctx.query.p || ""), path = p.split("?")[0], qs = p.split("?")[1] || "";
  if (!allowed(path) || path.includes("..") || (qs && !qs.split("&").every((kv) => kv === "ref=" + BRANCH() || /^t=\d+$/.test(kv)))) return err(400, "path not allowed");
  if (!["GET", "POST", "PATCH"].includes(ctx.method)) return err(405, "method");
  const r = await fetch(REPO + p, {
    method: ctx.method,
    headers: { Authorization: "Bearer " + process.env.GITHUB_TOKEN, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "sham-admin", ...(ctx.method !== "GET" ? { "Content-Type": "application/json" } : {}) },
    body: ctx.method === "GET" ? undefined : JSON.stringify(ctx.body || {})
  });
  let body = {}; try { body = await r.json(); } catch (e) {}
  if (ctx.method === "PATCH" && r.ok && db.has()) await db.audit(me.user.email, "publish_static", "github", BRANCH(), null, null, ctx.ip);
  return { status: r.status, body };
}
module.exports = vercel(handler);
module.exports.handler = handler;
