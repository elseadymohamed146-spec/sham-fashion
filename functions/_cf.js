// غلاف Cloudflare Pages Functions لنفس الـ handlers (بديل vercel() في api/_http.js)
import { errorOut, run } from "../api/_http.js";
export function cf(handler) {
  return async ({ request, env, waitUntil }) => {
    // كاش Cloudflare للردود العامة (الكتالوج والتقييمات): أغلب الزيارات مابتلمسش قاعدة البيانات ولا بتستهلك وقت معالجة
    const cacheable = request.method === "GET" && new URL(request.url).pathname === "/api/shop";
    const cache = cacheable && globalThis.caches ? caches.default : null;
    if (cache) { const hit = await cache.match(request); if (hit) return hit; }
    globalThis.process = globalThis.process || {};
    process.env = { ...(process.env || {}), ...env }; // نفس أسماء المتغيرات على المنصتين
    const url = new URL(request.url);
    let body = {};
    if (request.method !== "GET" && request.method !== "HEAD") { try { body = await request.json(); } catch (e) { body = {}; } }
    const headers = {}; request.headers.forEach((v, k) => (headers[k] = v));
    const ctx = {
      method: request.method, query: Object.fromEntries(url.searchParams), body, headers,
      ip: request.headers.get("cf-connecting-ip") || (request.headers.get("x-forwarded-for") || "").split(",")[0].trim(),
      cookie: (name) => { const m = (headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)")); return m ? decodeURIComponent(m[1]) : ""; }
    };
    let out;
    try { out = await run(handler, ctx); } catch (e) { console.error(e); out = errorOut(e); }
    const h = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    for (const [k, v] of Object.entries(out.headers || {})) h.set(k, v);
    if (out.cookie) h.append("Set-Cookie", out.cookie);
    const resp = new Response(JSON.stringify(out.body ?? {}), { status: out.status || 200, headers: h });
    if (cache && resp.status === 200 && /s-maxage/.test(h.get("Cache-Control") || "")) { const p = cache.put(request, resp.clone()); waitUntil ? waitUntil(p) : await p; }
    return resp;
  };
}
