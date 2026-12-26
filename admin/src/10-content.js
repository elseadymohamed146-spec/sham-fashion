
  async function gh(path, opts = {}) {
    const res = await fetch("/api/gh?p=" + encodeURIComponent(path), {
      ...opts, credentials: "same-origin",
      headers: opts.body ? { "Content-Type": "application/json" } : {}
    });
    if (!res.ok) {
      let msg = res.status + ""; try { msg = (await res.json()).message || msg; } catch (e) {}
      const err = new Error(msg); err.status = res.status; throw err;
    }
    return res.status === 204 ? null : res.json();
  }
  const b64ToText = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, "")), (c) => c.charCodeAt(0)));
  const textToB64 = (txt) => { const bytes = new TextEncoder().encode(txt); let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  async function readFile(path) {
    const f = await gh("/contents/" + encodeURI(path) + "?ref=" + BRANCH + "&t=" + Date.now());
    return b64ToText(f.content);
  }
  function parseData(txt) {
    const i = txt.indexOf("="); return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, ""));
  }
  // one commit with many files: files = [{path, b64}] ; deletes = [path]
  async function commit(message, files, deletes) {
    const ref = await gh("/git/ref/heads/" + BRANCH);
    const base = await gh("/git/commits/" + ref.object.sha);
    const tree = [];
    for (const f of files) {
      const blob = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: f.b64, encoding: "base64" }) });
      tree.push({ path: f.path, mode: "100644", type: "blob", sha: blob.sha });
    }
    for (const d of deletes) tree.push({ path: d, mode: "100644", type: "blob", sha: null });
    const t = await gh("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: base.tree.sha, tree }) });
    const c = await gh("/git/commits", { method: "POST", body: JSON.stringify({ message, tree: t.sha, parents: [ref.object.sha] }) });
    await gh("/git/refs/heads/" + BRANCH, { method: "PATCH", body: JSON.stringify({ sha: c.sha }) });
    return c.sha;
  }


/* ---------- content (config.js on GitHub) + static media ---------- */
let S = {}, S0 = "", P = [], contentErr = "";
let pending = {};          // path -> {b64, url}  صور جديدة مستنية تتنشر
const imgUrl = (path) => (pending[path] ? pending[path].url : /^https?:/.test(path) ? path : "/" + path);
const thumbOf = (path) => (/\.webp$/.test(path) && !/-t\.webp$/.test(path) ? path.replace(/\.webp$/, "-t.webp") : path);
const dirty = () => !!S0 && (JSON.stringify(S) !== S0 || Object.keys(pending).length > 0);
function markDirty() { $("#savebar").hidden = !dirty(); }
async function loadContent() {
  contentErr = "";
  if (!ME.github) { contentErr = "github"; return; }
  try { S = parseData(await readFile("config.js")); S0 = JSON.stringify(S); } catch (e) { contentErr = e.message || "load"; }
}
async function loadProducts() { if (!ME.db || !can("catalog:view") && !can("orders:edit")) return; try { P = (await D("products")).products; } catch (e) { P = []; } }
// نشر الملفات الثابتة: config.js + الصور الجديدة في commit واحد → Vercel بينشر مرة واحدة
async function publishStatic(msg, onlyImages) {
  const files = Object.keys(pending).map((p) => ({ path: p, b64: pending[p].b64 }));
  if (pending.__thumbs) delete pending.__thumbs;
  if (!onlyImages) files.push({ path: "config.js", b64: textToB64("// إعدادات المتجر — بتتعدل من SHAM STUDIO (/admin)\nwindow.STORE = " + JSON.stringify(S, null, 1) + ";\n") });
  if (!files.length) return;
  await commit(msg + " — " + ME.user.name, files, []);
  Object.values(pending).forEach((x) => x.url && URL.revokeObjectURL(x.url));
  pending = {};
  if (!onlyImages) S0 = JSON.stringify(S);
}
$("#saveBtn").onclick = async () => {
  const btn = $("#saveBtn"); btn.disabled = true; $("#saveMsg").textContent = "جاري النشر…";
  try { await publishStatic("تعديل محتوى الموقع"); markDirty(); render(); toast("اتنشر ✓ الموقع هيتحدث خلال دقيقة تقريباً"); }
  catch (e) { toast(e.status === 403 ? "مالكش صلاحية تنشر" : "النشر ماتمش: " + e.message, true); }
  finally { btn.disabled = false; $("#saveMsg").textContent = "فيه تغييرات على تصميم الموقع لسه ماتنشرتش"; }
};
$("#discardBtn").onclick = () => { if (!confirm("هترجّع كل التغييرات اللي ماتنشرتش. متأكد؟")) return; S = JSON.parse(S0); pending = {}; markDirty(); render(); };

// ضغط الصور: WebP بجودة عالية لصفحة المنتج + نسخة صغيرة للكتالوج (JPEG لو المتصفح مابيدعمش WebP)
async function encode(img, maxW, maxH, quality) {
  const k = Math.min(1, maxW / img.width, maxH / img.height);
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, c.width, c.height);
  let blob = await new Promise((ok) => c.toBlob(ok, "image/webp", quality));
  if (!blob || blob.type !== "image/webp") blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", quality));
  return blob;
}
const blobB64 = (blob) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
async function processImage(file, base) {
  if (!/^image\//.test(file.type) || file.size > 25 * 1024 * 1024) throw new Error("ملف مش صورة أو أكبر من 25 ميجا");
  const url = URL.createObjectURL(file);
  const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
  URL.revokeObjectURL(url);
  // جودة بتتظبط عشان الصورة تبقى في حدود 150–350 KB من غير ما تبوّظ تفاصيل التطريز
  let q = 0.86, big = await encode(img, 1400, 1800, q);
  while (big.size > 360 * 1024 && q > 0.6) { q -= 0.06; big = await encode(img, 1400, 1800, q); }
  const thumb = await encode(img, 520, 680, 0.78);
  const ext = big.type === "image/webp" ? "webp" : "jpg";
  const path = "images/p/" + base + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + "." + ext;
  pending[path] = { b64: await blobB64(big), url: URL.createObjectURL(big), size: big.size };
  if (ext === "webp") pending[path.replace(/\.webp$/, "-t.webp")] = { b64: await blobB64(thumb), size: thumb.size };
  return path;
}
