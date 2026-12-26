(function () {
  "use strict";
  const OWNER = "elseadymohamed146-spec", REPO = "sham-fashion", BRANCH = "main";
    const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));

  try { localStorage.removeItem("sham_admin_token"); } catch (e) {}

  /* ---------- GitHub ---------- */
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

  /* ---------- state ---------- */
  let P = [], S = {}, P0 = "", S0 = "";
  let pending = {};          // path -> {b64, url}  new images waiting to be saved
  let deleted = new Set();   // image paths to delete on save
  let tab = "products";

  const dirty = () => !!P0 && (JSON.stringify(P) !== P0 || JSON.stringify(S) !== S0 || Object.keys(pending).length || deleted.size);
  function markDirty() { $("#savebar").hidden = !dirty(); }
  function toast(m, bad) { const t = $("#toast"); t.textContent = m; t.className = "toast" + (bad ? " bad" : ""); t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3500); }
  const imgUrl = (path) => (pending[path] ? pending[path].url : "/" + path);

  /* ---------- login ---------- */
  async function start() {
    try {
      const s = await fetch("/api/login", { credentials: "same-origin" });
      if (s.status === 503) return showLogin("لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel.");
      if (s.status !== 200) return showLogin();
      const repo = await gh("");
      if (!repo.permissions || !repo.permissions.push) throw Object.assign(new Error("noperm"), { status: 403 });
      const [pt, st] = await Promise.all([readFile("products.js"), readFile("config.js")]);
      P = parseData(pt); S = parseData(st); P0 = JSON.stringify(P); S0 = JSON.stringify(S);
      $("#login").hidden = true; $("#app").hidden = false;
      $("#repoLink").href = "https://github.com/" + OWNER + "/" + REPO;
      render();
    } catch (e) {
      showLogin(e.status === 401 ? "انتهت الجلسة، ادخل تاني." : e.status === 403 || e.status === 404 ? "المفتاح ده مالوش صلاحية تعديل على مستودع sham-fashion. راجع خطوة Contents: Read and write." : "حصلت مشكلة في الاتصال: " + e.message);
    }
  }
  function showLogin(msg) {
    $("#app").hidden = true; $("#login").hidden = false;
    $("#loginErr").hidden = !msg; $("#loginErr").textContent = msg || "";
  }
  $("#loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const email = $("#emailInput").value.trim(), password = $("#passInput").value;
    if (!email || !password) return;
    $("#loginBtn").disabled = true; $("#loginErr").hidden = true;
    try {
      const r = await fetch("/api/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      if (r.status === 200) { $("#passInput").value = ""; await start(); }
      else showLogin(r.status === 401 ? "الإيميل أو الباسورد غلط." : r.status === 503 ? "لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel." : "حصلت مشكلة، جرب تاني.");
    } catch (err) { showLogin("مفيش اتصال، جرب تاني."); }
    finally { $("#loginBtn").disabled = false; }
  };
  $("#logoutBtn").onclick = () => {
    if (dirty() && !confirm("فيه تغييرات ماتحفظتش. تخرج برضه؟")) return;
    fetch("/api/login", { method: "DELETE", credentials: "same-origin" }).finally(() => { P0 = ""; showLogin(); });
  };
  addEventListener("beforeunload", (e) => { if (dirty()) { e.preventDefault(); e.returnValue = ""; } });

  /* ---------- save ---------- */
  $("#saveBtn").onclick = async () => {
    const btn = $("#saveBtn"); btn.disabled = true; $("#saveMsg").textContent = "جاري الحفظ…";
    try {
      // drop pending images no longer used, and never delete an image still in use
      const used = new Set(P.flatMap((p) => p.images || []));
      const files = Object.keys(pending).filter((p) => used.has(p)).map((p) => ({ path: p, b64: pending[p].b64 }));
      const dels = [...deleted].filter((p) => !used.has(p) && !pending[p]);
      P.forEach((p) => { p.image = (p.images || [])[0] || ""; p.image2 = (p.images || [])[1] || ""; });
      files.push({ path: "products.js", b64: textToB64("// بيانات الموديلات — بتتعدل من لوحة التحكم /admin\nwindow.PRODUCTS = " + JSON.stringify(P, null, 1) + ";\n") });
      files.push({ path: "config.js", b64: textToB64("// إعدادات المتجر — بتتعدل من لوحة التحكم /admin (أو يدوياً هنا بنفس الصيغة)\nwindow.STORE = " + JSON.stringify(S, null, 1) + ";\n") });
      await commit("تعديل من لوحة التحكم", files, dels);
      Object.values(pending).forEach((x) => URL.revokeObjectURL(x.url));
      pending = {}; deleted = new Set(); P0 = JSON.stringify(P); S0 = JSON.stringify(S);
      markDirty(); render();
      toast("اتحفظ ✓ الموقع هيتحدث خلال دقيقة تقريباً");
    } catch (e) {
      toast("الحفظ ماتمش: " + e.message, true);
    } finally { btn.disabled = false; $("#saveMsg").textContent = "فيه تغييرات لسه ماتحفظتش"; }
  };
  $("#discardBtn").onclick = () => {
    if (!confirm("هترجّع كل التغييرات اللي ماتحفظتش. متأكد؟")) return;
    P = JSON.parse(P0); S = JSON.parse(S0);
    Object.values(pending).forEach((x) => URL.revokeObjectURL(x.url)); pending = {}; deleted = new Set();
    markDirty(); render();
  };

  /* ---------- tabs ---------- */
  $("#tabs").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tab = b.dataset.tab; $$("#tabs button").forEach((x) => x.classList.toggle("on", x === b)); render();
  };
  function render() {
    ({ products: viewProducts, home: viewHome, store: viewStore, sizes: viewSizes, categories: viewCategories, advanced: viewAdvanced })[tab]();
    markDirty();
  }
  const types = () => (S.categories || []).map((c) => c.type);
  const label = (t) => ((S.categories || []).find((c) => c.type === t) || { label: t }).label;

  /* ---------- products ---------- */
  let q = "", fType = "", fState = "";
  function viewProducts() {
    const list = P.map((p, i) => ({ p, i })).filter(({ p }) =>
      (!fType || p.type === fType) &&
      (!fState || (fState === "nophoto" ? !(p.images || []).length : fState === "noprice" ? p.price == null : fState === "sold" ? p.soldOut : fState === "hidden" ? p.hidden : true)) &&
      (!q || (p.name + " " + p.code + " " + p.id).includes(q)));
    $("#view").innerHTML =
      '<div class="page-head"><h1>الموديلات <span class="muted">(' + P.length + ")</span></h1><button class=\"btn btn-dark\" id=\"addP\">+ موديل جديد</button></div>" +
      '<div class="toolbar"><input id="q" placeholder="بحث بالاسم أو الكود" value="' + esc(q) + '">' +
        '<select id="fType"><option value="">كل الأقسام</option>' + types().map((t) => "<option" + (t === fType ? " selected" : "") + ' value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("") + "</select>" +
        '<select id="fState"><option value="">الكل</option>' + [["nophoto", "من غير صور"], ["noprice", "من غير سعر"], ["sold", "نفدت"], ["hidden", "مخفي"]].map(([v, l]) => "<option" + (v === fState ? " selected" : "") + ' value="' + v + '">' + l + "</option>").join("") + "</select></div>" +
      '<div class="plist">' + (list.length ? list.map(({ p, i }) => {
        const img = (p.images || [])[0];
        return '<div class="prow' + (p.hidden ? " off" : "") + '">' +
          (img ? '<img src="' + esc(imgUrl(img)) + '" alt="" loading="lazy">' : '<div class="noimg">مفيش صورة</div>') +
          "<div><b>" + esc(p.name) + '</b><div class="meta">' + esc(label(p.type)) + (p.code ? " · كود " + esc(p.code) : "") + " · " + (p.images || []).length + " صورة</div>" +
            '<div class="badges">' + (p.isNew ? '<span class="bd">جديد</span>' : "") + (p.soldOut ? '<span class="bd r">نفدت</span>' : "") + (p.hidden ? '<span class="bd r">مخفي</span>' : "") +
            ((S.rack || []).includes(p.id) ? '<span class="bd g">الشماعة</span>' : "") + ((S.newArrivals || []).includes(p.id) ? '<span class="bd g">القطع الجديدة</span>' : "") + ((S.seasonPicks || []).includes(p.id) ? '<span class="bd g">الموسم</span>' : "") + "</div></div>" +
          '<span class="price">' + (p.price == null ? '<span class="muted">على الواتساب</span>' : p.price.toLocaleString("en-US") + " ج.م") + "</span>" +
          '<div class="acts"><button class="icon" data-up="' + i + '" title="لفوق">▲</button><button class="icon" data-down="' + i + '" title="لتحت">▼</button><button class="icon" data-edit="' + i + '" title="تعديل">✎</button></div></div>';
      }).join("") : '<p class="muted">مفيش موديلات بالبحث ده.</p>') + "</div>";
    $("#q").oninput = (e) => { q = e.target.value.trim(); viewProducts(); const el = $("#q"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); };
    $("#fType").onchange = (e) => { fType = e.target.value; viewProducts(); };
    $("#fState").onchange = (e) => { fState = e.target.value; viewProducts(); };
    $("#addP").onclick = () => openEditor(-1);
    $(".plist").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.edit) openEditor(Number(b.dataset.edit));
      const move = (i, d) => { const j = i + d; if (j < 0 || j >= P.length) return; [P[i], P[j]] = [P[j], P[i]]; markDirty(); viewProducts(); };
      if (b.dataset.up) move(Number(b.dataset.up), -1);
      if (b.dataset.down) move(Number(b.dataset.down), 1);
    };
  }

  /* ---------- editor ---------- */
  let edIdx = -1, ed = null;
  const ed$ = (id) => $("#" + id);
  function openEditor(i) {
    edIdx = i;
    ed = i < 0 ? { id: "n" + Date.now().toString(36), code: "", name: "", type: types()[0] || "عباية", colors: [], price: null, note: "", images: [], isNew: true } : clone(P[i]);
    ed.images = ed.images || [];
    ed$("edTitle").textContent = i < 0 ? "موديل جديد" : "تعديل: " + ed.name;
    ed$("fName").value = ed.name; ed$("fCode").value = ed.code || "";
    ed$("fType").innerHTML = types().map((t) => '<option value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("");
    ed$("fType").value = ed.type;
    ed$("fPrice").value = ed.price == null ? "" : ed.price;
    ed$("fColors").value = (ed.colors || []).join(" - ");
    ed$("fNote").value = ed.note || "";
    ed$("fNew").checked = !!ed.isNew; ed$("fSold").checked = !!ed.soldOut; ed$("fHidden").checked = !!ed.hidden;
    ed$("fRack").checked = (S.rack || []).includes(ed.id);
    ed$("fNewArr").checked = (S.newArrivals || []).includes(ed.id);
    ed$("fSeason").checked = (S.seasonPicks || []).includes(ed.id);
    ed$("edDelete").hidden = i < 0; ed$("edErr").hidden = true;
    drawImgs();
    $("#editor").hidden = false;
  }
  function closeEditor() { $("#editor").hidden = true; ed = null; }
  $("#editor").addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.id === "editor") closeEditor(); });
  function drawImgs() {
    ed$("fImgs").innerHTML = ed.images.map((p, k) =>
      '<div class="img' + (k === 0 ? " main" : "") + '"><img src="' + esc(imgUrl(p)) + '" alt="">' + (k === 0 ? '<span class="lbl">الأساسية</span>' : "") + (pending[p] ? '<span class="new">جديدة</span>' : "") +
      '<div class="tools"><button data-l="' + k + '" title="قدّام">→</button><button data-main="' + k + '" title="خليها الأساسية">★</button><button data-rm="' + k + '" title="حذف">🗑</button><button data-r="' + k + '" title="ورا">←</button></div></div>').join("") || '<p class="muted">مفيش صور لسه.</p>';
  }
  ed$("fImgs").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const a = ed.images, sw = (i, j) => { if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; };
    if (b.dataset.l) sw(+b.dataset.l, +b.dataset.l - 1);
    if (b.dataset.r) sw(+b.dataset.r, +b.dataset.r + 1);
    if (b.dataset.main) a.unshift(a.splice(+b.dataset.main, 1)[0]);
    if (b.dataset.rm) a.splice(+b.dataset.rm, 1);
    drawImgs();
  };
  async function resize(file) {
    const url = URL.createObjectURL(file);
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, 1000 / img.width, 1300 / img.height);
    const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.82));
    const b64 = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
    return { b64, url: URL.createObjectURL(blob) };
  }
  async function addFiles(files) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) return;
    toast("بجهّز " + list.length + " صورة…");
    for (const f of list) {
      try {
        const r = await resize(f);
        const path = "images/p/" + ed.id + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + ".jpg";
        pending[path] = r; ed.images.push(path);
      } catch (e) { toast("الصورة " + f.name + " مش مقروءة", true); }
    }
    drawImgs();
  }
  ed$("fFiles").onchange = (e) => { addFiles(e.target.files); e.target.value = ""; };
  const drop = ed$("drop");
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));

  function setIn(list, id, on) {
    S[list] = (S[list] || []).filter((x) => x !== id); if (on) S[list].push(id);
  }
  ed$("edOk").onclick = () => {
    const name = ed$("fName").value.trim();
    if (!name) { ed$("edErr").textContent = "اكتب اسم الموديل"; ed$("edErr").hidden = false; return; }
    const pr = ed$("fPrice").value.trim();
    const before = edIdx >= 0 ? P[edIdx].images || [] : [];
    Object.assign(ed, {
      name, code: ed$("fCode").value.trim(), type: ed$("fType").value,
      price: pr === "" ? null : Math.max(0, Math.round(Number(pr))),
      colors: ed$("fColors").value.split(/[-،,]/).map((s) => s.trim()).filter(Boolean),
      note: ed$("fNote").value.trim(), isNew: ed$("fNew").checked, soldOut: ed$("fSold").checked, hidden: ed$("fHidden").checked
    });
    ["isNew", "soldOut", "hidden"].forEach((k) => { if (!ed[k]) delete ed[k]; });
    ed.image = ed.images[0] || ""; ed.image2 = ed.images[1] || "";
    before.filter((p) => !ed.images.includes(p)).forEach((p) => deleted.add(p));
    setIn("rack", ed.id, ed$("fRack").checked); setIn("newArrivals", ed.id, ed$("fNewArr").checked); setIn("seasonPicks", ed.id, ed$("fSeason").checked);
    if (edIdx < 0) P.unshift(ed); else P[edIdx] = ed;
    closeEditor(); markDirty(); viewProducts();
    toast("اتعدّل — دوس \"حفظ ونشر\" فوق عشان ينزل على الموقع");
  };
  ed$("edDelete").onclick = () => {
    if (!confirm("هتمسح الموديل \"" + P[edIdx].name + "\" وصوره من الموقع بعد الحفظ. متأكد؟")) return;
    (P[edIdx].images || []).forEach((p) => deleted.add(p));
    ["rack", "newArrivals", "seasonPicks"].forEach((l) => setIn(l, P[edIdx].id, false));
    P.splice(edIdx, 1); closeEditor(); markDirty(); viewProducts();
  };

  /* ---------- generic editors for settings ---------- */
  const field = (lbl, key, val, opts = {}) =>
    '<div class="field"><label>' + lbl + (opts.hint ? ' <span class="muted">' + opts.hint + "</span>" : "") + "</label>" +
    (opts.area ? '<textarea data-k="' + key + '">' + esc(val) + "</textarea>" : '<input data-k="' + key + '" value="' + esc(val) + '"' + (opts.ltr ? ' dir="ltr"' : "") + ">") + "</div>";
  const lines = (lbl, key, arr, hint) => field(lbl, key, (arr || []).join("\n"), { area: true, hint: hint || "(كل سطر لوحده)" });
  function get(path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), S); }
  function set(path, v) { const ks = path.split("."); let o = S; ks.slice(0, -1).forEach((k) => (o = o[k] = o[k] || {})); o[ks.at(-1)] = v; }
  function bindFields(root, linesKeys = []) {
    $$("[data-k]", root).forEach((el) => el.addEventListener("input", () => {
      const k = el.dataset.k;
      set(k, linesKeys.includes(k) ? el.value.split("\n").map((s) => s.trim()).filter(Boolean) : el.value);
      markDirty();
    }));
  }
  // table editor: rows of objects
  function tableEditor(title, key, cols, blank) {
    const rows = get(key) || [];
    return '<div class="card"><h3>' + title + '</h3><div class="rows" data-table="' + key + '">' +
      rows.map((r, i) => '<div class="row" style="grid-template-columns:' + cols.map((c) => c.w || "1fr").join(" ") + ' auto">' +
        cols.map((c) => (c.area ? '<textarea data-t="' + i + '" data-c="' + c.k + '" rows="2" placeholder="' + esc(c.l) + '">' + esc(r[c.k]) + "</textarea>" : '<input data-t="' + i + '" data-c="' + c.k + '" value="' + esc(r[c.k]) + '" placeholder="' + esc(c.l) + '">')).join("") +
        '<button class="icon" data-del="' + i + '" title="حذف">✕</button></div>').join("") +
      '</div><button class="btn btn-light add-row" data-add="' + key + '" data-blank=\'' + esc(JSON.stringify(blank)) + "'>+ إضافة</button></div>";
  }
  function bindTables(root, rerender) {
    $$("[data-table]", root).forEach((box) => {
      const key = box.dataset.table;
      box.addEventListener("input", (e) => { const el = e.target; if (el.dataset.t == null) return; get(key)[+el.dataset.t][el.dataset.c] = el.value; markDirty(); });
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-del]"); if (!b) return; get(key).splice(+b.dataset.del, 1); markDirty(); rerender(); });
    });
    $$("[data-add]", root).forEach((b) => (b.onclick = () => { const k = b.dataset.add; if (!get(k)) set(k, []); get(k).push(JSON.parse(b.dataset.blank)); markDirty(); rerender(); }));
  }

  function viewHome() {
    const H = S.hero || (S.hero = {});
    $("#view").innerHTML = '<div class="page-head"><h1>الصفحة الرئيسية</h1></div>' +
      '<div class="card"><h3>الشريط اللي فوق</h3>' + lines("الرسايل (بتتبدّل كل 4 ثواني)", "announcements", S.announcements) + "</div>" +
      '<div class="card"><h3>الواجهة</h3>' + field("كلمة صغيرة فوق العنوان", "hero.kicker", H.kicker) + field("العنوان", "hero.title", H.title, { area: true, hint: "(Enter = سطر جديد)" }) + field("الكلام تحت العنوان", "hero.text", H.text, { area: true }) +
        '<div class="grid2">' + field("زرار 1 — الكلام", "hero.cta1.label", (H.cta1 || {}).label) + field("زرار 1 — اللينك", "hero.cta1.href", (H.cta1 || {}).href, { ltr: true, hint: "#/c/عباية" }) +
        field("زرار 2 — الكلام", "hero.cta2.label", (H.cta2 || {}).label) + field("زرار 2 — اللينك", "hero.cta2.href", (H.cta2 || {}).href, { ltr: true }) + "</div>" +
        field("فيديو الواجهة", "hero.video", H.video, { ltr: true, hint: "مسار الملف، مثلاً videos/v1.mp4" }) + field("صورة الواجهة (لو مفيش فيديو)", "hero.image", H.image, { ltr: true }) + "</div>" +
      '<div class="card"><h3>قسم "الأم وبنتها"</h3>' + field("الصورة", "splitImage", S.splitImage, { ltr: true, hint: "مسار صورة، مثلاً images/p/sh87-1.jpg" }) + "</div>" +
      '<div class="card"><h3>فيديوهات "شوفي بالفيديو"</h3>' + lines("مسارات الفيديوهات", "videos", S.videos, "(كل فيديو في سطر، مثلاً videos/v2.mp4)") + "</div>" +
      '<div class="card"><h3>الموديلات المميزة</h3><p class="muted">بتختارها من صفحة تعديل كل موديل: "على الشماعة"، "القطع الجديدة"، "اختيارات الموسم".</p></div>';
    bindFields($("#view"), ["announcements", "videos"]);
  }
  function viewStore() {
    $("#view").innerHTML = '<div class="page-head"><h1>بيانات المتجر</h1></div>' +
      '<div class="card"><h3>التواصل</h3><div class="grid2">' +
        field("رقم الواتساب (دولي)", "whatsapp", S.whatsapp, { ltr: true, hint: "مثلاً 201501008189" }) + field("رقم الواتساب (للعرض)", "phoneDisplay", S.phoneDisplay, { ltr: true }) +
        field("الإيميل", "email", S.email, { ltr: true }) + field("العملة", "currency", S.currency) +
        field("لينك فيسبوك", "facebook", S.facebook, { ltr: true }) + field("لينك إنستجرام", "instagram", S.instagram, { ltr: true }) + "</div></div>" +
      '<div class="card"><h3>الشحن والدفع والسياسات</h3>' + lines("الشحن", "shipping", S.shipping) + lines("طرق الدفع", "payment", S.payment) + lines("الاستبدال والاسترجاع", "policy", S.policy) + "</div>";
    bindFields($("#view"), ["shipping", "payment", "policy"]);
  }
  function viewSizes() {
    $("#view").innerHTML = '<div class="page-head"><h1>المقاسات والأسئلة</h1></div>' +
      '<div class="card"><h3>اختيارات المقاس</h3>' + lines("المقاسات اللي بتظهر للزبونة", "sizes", S.sizes) + "</div>" +
      tableEditor("جدول المقاسات", "sizeChart", [{ k: "size", l: "المقاس" }, { k: "weight", l: "الوزن" }, { k: "width", l: "العرض من الباط للباط" }, { k: "note", l: "ملاحظة" }], { size: "", weight: "", width: "", note: "" }) +
      tableEditor("الأسئلة الشائعة", "faq", [{ k: "q", l: "السؤال" }, { k: "a", l: "الإجابة", area: true, w: "2fr" }], { q: "", a: "" });
    bindFields($("#view"), ["sizes"]); bindTables($("#view"), viewSizes);
  }
  function viewCategories() {
    $("#view").innerHTML = '<div class="page-head"><h1>الأقسام</h1></div><p class="muted">"النوع" هو اللي بيتربط بيه الموديل، و"الاسم" هو اللي بيظهر في القائمة. لو غيّرت النوع، غيّره كمان في الموديلات.</p>' +
      tableEditor("الأقسام بالترتيب", "categories", [{ k: "type", l: "النوع (مثلاً عباية)" }, { k: "label", l: "الاسم في القائمة (مثلاً عبايات)" }], { type: "", label: "" });
    bindTables($("#view"), viewCategories);
  }
  function viewAdvanced() {
    $("#view").innerHTML = '<div class="page-head"><h1>متقدم</h1></div>' +
      '<div class="card"><h3>الكود</h3><p>الكود كله على حسابك في GitHub، وانت صاحبه والأدمن عليه: <a href="https://github.com/' + OWNER + "/" + REPO + '" target="_blank" rel="noopener">github.com/' + OWNER + "/" + REPO + "</a>. أي تعديل في الملفات هناك بينزل على الموقع لوحده.</p></div>" +
      '<div class="card"><h3>تعديل البيانات مباشرة</h3><p class="muted">للتعديلات الكبيرة مرة واحدة. أي غلطة في الصيغة هتتمنع قبل الحفظ.</p>' +
      '<div class="field"><label>الموديلات (JSON)</label><textarea class="code" id="rawP"></textarea></div>' +
      '<div class="field"><label>الإعدادات (JSON)</label><textarea class="code" id="rawS"></textarea></div>' +
      '<button class="btn btn-dark" id="applyRaw">تطبيق</button> <span class="err" id="rawErr" hidden></span></div>';
    $("#rawP").value = JSON.stringify(P, null, 1); $("#rawS").value = JSON.stringify(S, null, 1);
    $("#applyRaw").onclick = () => {
      try {
        const np = JSON.parse($("#rawP").value), ns = JSON.parse($("#rawS").value);
        if (!Array.isArray(np)) throw new Error("الموديلات لازم تكون قائمة [ ... ]");
        P = np; S = ns; markDirty(); $("#rawErr").hidden = true; toast("اتطبق — دوس \"حفظ ونشر\"");
      } catch (e) { $("#rawErr").textContent = "في غلطة: " + e.message; $("#rawErr").hidden = false; }
    };
  }

  start();
})();
