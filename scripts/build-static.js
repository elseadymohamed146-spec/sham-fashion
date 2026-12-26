// بيجهّز مجلد dist للنشر الثابت (Cloudflare Pages): الواجهة واللوحة والصور بس — من غير كود السيرفر أو الوثائق
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "dist");
const keep = ["index.html", "app.js", "style.css", "config.js", "products.js", "images", "videos", "admin/index.html", "admin/admin.js", "admin/admin.css"];
fs.rmSync(out, { recursive: true, force: true });
for (const k of keep) { const src = path.join(root, k); if (fs.existsSync(src)) fs.cpSync(src, path.join(out, k), { recursive: true }); }
fs.writeFileSync(path.join(out, "_headers"), "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/images/*\n  Cache-Control: public, max-age=31536000, immutable\n/videos/*\n  Cache-Control: public, max-age=31536000, immutable\n/admin/*\n  Cache-Control: no-cache\n");
console.log("dist ready:", fs.readdirSync(out).join(", "));
