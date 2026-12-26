let PF = { q: "", type: "", state: "", sort: "sort", page: 0 }, PSEL = new Set(), STOCKSUM = {};
const completeness = (p) => { const checks = [p.name, p.code, p.type, p.price != null, (p.images || []).length, p.colors.length, p.note, (p.attrs || {}).material]; return Math.round((checks.filter(Boolean).length / checks.length) * 100); };
const norm = (s) => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();
VIEWS.products = async function () {
  await loadProducts();
  try { const inv = (await D("inventory")).variants; STOCKSUM = {}; inv.forEach((v) => { const s = STOCKSUM[v.productId] || (STOCKSUM[v.productId] = { tracked: 0, avail: 0, out: 0 }); if (v.tracked) { s.tracked++; s.avail += v.available; if (v.available <= 0) s.out++; } }); } catch (e) {}
  if (tab !== "products") return;
  if (!P.length) {
    $("#view").innerHTML = '<div class="page-head"><h1>المنتجات</h1></div><div class="setup"><h3>قاعدة البيانات لسه فاضية</h3><p>انقل الـ 96 موديل الحاليين من products.js بأكوادهم وأسعارهم وصورهم. العملية بتقارن العدد قبل وبعد، والملف الأصلي بيفضل زي ما هو.</p>' + (isOwner() ? '<button class="btn btn-dark" id="impStatic">نقل المنتجات الحالية لقاعدة البيانات</button>' : '<p class="muted">النقل للمالك بس.</p>') + "</div>";
    if ($("#impStatic")) $("#impStatic").onclick = async () => { try { const r = await DP("products_import", { source: "static" }); toast("اتنقل " + r.after + " من " + r.source + " منتج، و" + r.variants + " لون×مقاس"); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
    return;
  }
  drawProducts();
};
function drawProducts() {
  const ed = can("catalog:edit");
  let list = P.filter((p) => (!PF.type || p.type === PF.type) && (!PF.q || norm(p.name + " " + p.code + " " + p.id + " " + p.note).includes(norm(PF.q))) &&
    (!PF.state || ({ nophoto: !(p.images || []).length, noprice: p.price == null, sold: p.soldOut, hidden: p.hidden && !p.archived, archived: p.archived, incomplete: completeness(p) < 75, discount: p.comparePrice > p.price, free: p.freeSize, live: !p.hidden && !p.archived })[PF.state]));
  if (PF.state !== "archived") list = list.filter((p) => !p.archived || PF.state === "archived");
  if (PF.sort !== "sort") list = list.slice().sort((a, b) => PF.sort === "price" ? (a.price ?? 1e9) - (b.price ?? 1e9) : PF.sort === "-price" ? (b.price ?? -1) - (a.price ?? -1) : PF.sort === "updated" ? new Date(b.updated) - new Date(a.updated) : PF.sort === "name" ? a.name.localeCompare(b.name, "ar") : completeness(a) - completeness(b));
  const per = 50, pages = Math.ceil(list.length / per); PF.page = Math.min(PF.page, Math.max(0, pages - 1));
  const shown = list.slice(PF.page * per, PF.page * per + per);
  $("#view").innerHTML = '<div class="page-head"><h1>المنتجات <span class="muted">(' + list.length + ")</span></h1><div class=\"acts\">" + (can("orders:export") || ed ? '<button class="btn btn-light" id="pExp">تصدير CSV</button>' : "") + (ed ? '<label class="btn btn-light">استيراد CSV<input type="file" id="pImp" accept=".csv" hidden></label><button class="btn btn-dark" id="addP">+ منتج</button>' : "") + "</div></div>" +
    '<div class="toolbar"><input id="pq" placeholder="بحث بالاسم أو الكود أو الوصف" value="' + esc(PF.q) + '"><select id="pType"><option value="">كل الأقسام</option>' + types().map((t) => "<option" + (t === PF.type ? " selected" : "") + ' value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("") + "</select>" +
    '<select id="pState"><option value="">الكل</option>' + [["live", "منشور"], ["hidden", "مخفي"], ["archived", "مؤرشف"], ["nophoto", "من غير صور"], ["noprice", "من غير سعر"], ["incomplete", "بيانات ناقصة"], ["sold", "نفدت"], ["discount", "عليه خصم"], ["free", "فري سايز"]].map(([v, l]) => '<option value="' + v + '"' + (v === PF.state ? " selected" : "") + ">" + l + "</option>").join("") + "</select>" +
    '<select id="pSort">' + [["sort", "ترتيب الموقع"], ["updated", "آخر تعديل"], ["name", "الاسم"], ["price", "السعر ↑"], ["-price", "السعر ↓"], ["complete", "الأقل اكتمالاً"]].map(([v, l]) => '<option value="' + v + '"' + (v === PF.sort ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
    (ed ? '<div class="sel-bar" id="pBar" hidden><b id="pN"></b> منتج: <select id="pOp"><option value="">إجراء جماعي…</option><option value="price_set">تحديد سعر</option><option value="price_pct">زيادة/تخفيض السعر %</option><option value="price_add">زيادة/تخفيض السعر بمبلغ</option><option value="compare_set">السعر قبل الخصم</option><option value="type">تغيير القسم</option><option value="show">نشر</option><option value="hide">إخفاء</option><option value="archive">أرشفة</option><option value="unarchive">إلغاء الأرشفة</option><option value="new_on">علامة جديد</option><option value="new_off">شيل علامة جديد</option><option value="sold_on">نفدت</option><option value="sold_off">متاحة</option><option value="free_on">فري سايز</option><option value="free_off">مقاسات عادية</option></select><button class="btn btn-dark" id="pGo">تطبيق</button></div>' : "") +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + (ed ? '<th><input type="checkbox" id="pAll"></th>' : "") + '<th></th><th>المنتج</th><th>ID</th><th>القسم</th><th class="num">السعر</th><th>المخزون</th><th>النشر</th><th>صور</th><th>اكتمال</th><th>آخر تعديل</th>' + (ed && PF.sort === "sort" ? "<th>ترتيب</th>" : "") + "</tr></thead><tbody>" +
    shown.map((p) => { const s = STOCKSUM[p.id]; return '<tr class="click" data-p="' + esc(p.id) + '">' + (ed ? '<td><input type="checkbox" data-sel="' + esc(p.id) + '"' + (PSEL.has(p.id) ? " checked" : "") + "></td>" : "") + "<td>" + ((p.images || [])[0] ? '<img src="' + esc(imgUrl(thumbOf(p.images[0]))) + '" onerror="this.onerror=null;this.src=\'' + esc(imgUrl(p.images[0])) + '\'" style="width:40px;height:52px;object-fit:cover;border-radius:5px" loading="lazy">' : '<div class="noimg" style="width:40px;height:52px;font-size:10px;display:grid;place-items:center;background:#efe6d8;border-radius:5px">—</div>') + "</td>" +
      "<td><b>" + esc(p.name) + "</b>" + (p.code ? '<br><span class="muted">كود ' + esc(p.code) + "</span>" : "") + (p.isNew ? ' <span class="bd">جديد</span>' : "") + (p.freeSize ? ' <span class="bd">فري سايز</span>' : "") + '</td><td class="ltr muted">' + esc(p.id) + "</td><td>" + esc(label(p.type)) + '</td><td class="num">' + (p.price == null ? '<span class="muted">على الواتساب</span>' : money(p.price)) + (p.comparePrice > p.price ? '<br><s class="muted">' + money(p.comparePrice) + "</s>" : "") + "</td>" +
      "<td>" + (p.soldOut ? '<span class="bd r">نفدت</span>' : s && s.tracked ? (s.out ? '<span class="bd r">' + s.out + " خلص</span> " : "") + '<span class="muted">' + s.avail + " قطعة</span>" : '<span class="muted">مش متابَع</span>') + "</td><td>" + (p.archived ? '<span class="bd">مؤرشف</span>' : p.hidden ? '<span class="bd r">مخفي</span>' : '<span class="bd g">منشور</span>') + "</td><td>" + (p.images || []).length + '</td><td><span class="complete"><i style="width:' + completeness(p) + '%"></i></span></td><td class="muted">' + day(p.updated) + "</td>" +
      (ed && PF.sort === "sort" ? '<td style="white-space:nowrap"><button class="icon" style="display:inline-grid" data-up="' + esc(p.id) + '">▲</button><button class="icon" style="display:inline-grid" data-down="' + esc(p.id) + '">▼</button></td>' : "") + "</tr>"; }).join("") + "</tbody></table></div>" +
    (pages > 1 ? '<div class="pager">' + Array.from({ length: pages }, (_, i) => '<button class="chip' + (i === PF.page ? " on" : "") + '" data-pg="' + i + '">' + (i + 1) + "</button>").join("") + "</div>" : "");
  const re = () => { PF.page = 0; drawProducts(); };
  let t; $("#pq").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { PF.q = e.target.value.trim(); re(); const el = $("#pq"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); };
  $("#pType").onchange = (e) => { PF.type = e.target.value; re(); }; $("#pState").onchange = (e) => { PF.state = e.target.value; re(); }; $("#pSort").onchange = (e) => { PF.sort = e.target.value; re(); };
  const upd = () => { if ($("#pBar")) { $("#pBar").hidden = !PSEL.size; $("#pN").textContent = PSEL.size; } }; upd();
  $("#view").onclick = async (e) => {
    const pg = e.target.closest("[data-pg]"); if (pg) { PF.page = +pg.dataset.pg; drawProducts(); return; }
    const cb = e.target.closest("[data-sel]"); if (cb) { cb.checked ? PSEL.add(cb.dataset.sel) : PSEL.delete(cb.dataset.sel); upd(); return; }
    const mv = e.target.closest("[data-up],[data-down]"); if (mv) { const id = mv.dataset.up || mv.dataset.down, i = P.findIndex((x) => x.id === id), j = i + (mv.dataset.up ? -1 : 1); if (j < 0 || j >= P.length) return; [P[i], P[j]] = [P[j], P[i]]; drawProducts(); clearTimeout(drawProducts.t); drawProducts.t = setTimeout(() => DP("products_reorder", { ids: P.map((x) => x.id) }).then(() => toast("الترتيب اتحفظ")), 900); return; }
    const tr = e.target.closest("[data-p]"); if (tr && !e.target.closest("input,button")) openEditor(tr.dataset.p);
  };
  if ($("#pAll")) $("#pAll").onchange = (e) => { shown.forEach((p) => (e.target.checked ? PSEL.add(p.id) : PSEL.delete(p.id))); drawProducts(); };
  if ($("#pGo")) $("#pGo").onclick = async () => {
    const op = $("#pOp").value; if (!op) return;
    let value = null;
    if (["price_set", "price_pct", "price_add", "compare_set"].includes(op)) { value = await ask("القيمة", op === "price_pct" ? "النسبة (مثلاً 10 أو -15)" : "المبلغ بالجنيه (فاضي = من غير سعر)"); if (value === null && op !== "price_set" && op !== "compare_set") return; }
    if (op === "type") { value = await ask("القسم الجديد", "اكتب نوع القسم زي ما هو (مثلاً عباية)"); if (!value) return; }
    if (!confirm("تطبيق على " + PSEL.size + " منتج؟ التغيير هيتسجل في سجل النشاط.")) return;
    try { const r = await DP("products_bulk", { ids: [...PSEL], op, value }); toast("اتعدّل " + r.count + " منتج ✓ — ظاهر في الموقع خلال دقيقة"); PSEL.clear(); VIEWS.products(); } catch (er) { toast(errMsg(er), true); }
  };
  if ($("#addP")) $("#addP").onclick = () => openEditor(null);
  if ($("#pExp")) $("#pExp").onclick = () => csvDownload("sham-products", [["id", "code", "name", "type", "price", "comparePrice", "colors", "note", "images", "isNew", "soldOut", "hidden", "freeSize", "archived", "material", "embroidery", "occasion", "sort"]].concat(P.map((p, i) => [p.id, p.code, p.name, p.type, p.price ?? "", p.comparePrice ?? "", p.colors.join(" - "), p.note, (p.images || []).join(" | "), p.isNew ? 1 : 0, p.soldOut ? 1 : 0, p.hidden ? 1 : 0, p.freeSize ? 1 : 0, p.archived ? 1 : 0, (p.attrs || {}).material || "", (p.attrs || {}).embroidery || "", (p.attrs || {}).occasion || "", i])));
  if ($("#pImp")) $("#pImp").onchange = async (e) => { const f = e.target.files[0]; if (f) importPreview(await f.text()); e.target.value = ""; };
}
function importPreview(text) {
  const rows = parseCsv(text); if (rows.length < 2) return toast("الملف فاضي", true);
  const H = rows[0].map((h) => h.trim()), idx = (k) => H.indexOf(k);
  if (idx("id") < 0 || idx("name") < 0) return toast("الملف لازم يكون فيه عمود id وعمود name (صدّر الأول عشان تاخد الشكل)", true);
  const issues = [], codes = {}, out = [];
  rows.slice(1).forEach((r, i) => {
    const g = (k) => (idx(k) >= 0 ? (r[idx(k)] || "").trim() : undefined);
    const p = { id: g("id"), code: g("code"), name: g("name"), type: g("type"), price: g("price") === "" ? null : Number(g("price")), comparePrice: g("comparePrice") ? Number(g("comparePrice")) : null, colors: (g("colors") || "").split(/\s*-\s*/).filter(Boolean), note: g("note") || "", images: (g("images") || "").split(/\s*\|\s*/).filter(Boolean),
      isNew: g("isNew") === "1", soldOut: g("soldOut") === "1", hidden: g("hidden") === "1", freeSize: g("freeSize") === "1", attrs: { material: g("material") || "", embroidery: g("embroidery") || "", occasion: g("occasion") || "" }, sort: g("sort") };
    const old = P.find((x) => x.id === p.id);
    if (!p.id || !p.name) issues.push("سطر " + (i + 2) + ": ناقص id أو name");
    if (p.price != null && isNaN(p.price)) issues.push("سطر " + (i + 2) + ": السعر مش رقم");
    if (p.code) { if (codes[p.code]) issues.push("سطر " + (i + 2) + ": الكود " + p.code + " متكرر في الملف"); codes[p.code] = 1; const dup = P.find((x) => x.code === p.code && x.id !== p.id); if (dup) issues.push("سطر " + (i + 2) + ": الكود " + p.code + " مستخدم في " + dup.id); }
    if (old) { p.images = p.images.length ? p.images : old.images; p.attrs = { ...old.attrs, ...Object.fromEntries(Object.entries(p.attrs).filter(([, v]) => v)) }; }
    out.push({ p, change: !old ? "جديد" : old.price !== p.price ? "سعر: " + money(old.price) + " ← " + money(p.price) : "تحديث" });
  });
  dialog('<div class="modal-head"><h2>معاينة الاستيراد</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p>' + out.length + " سطر: " + out.filter((x) => x.change === "جديد").length + " جديد، " + out.filter((x) => x.change.startsWith("سعر")).length + " تغيير سعر.</p>" +
    (issues.length ? '<div class="alert">' + issues.slice(0, 30).map(esc).join("<br>") + "</div>" : '<p class="muted">مفيش أخطاء.</p>') +
    '<div class="tbl-wrap" style="max-height:45vh"><table class="tbl"><thead><tr><th>ID</th><th>الاسم</th><th>التغيير</th></tr></thead><tbody>' + out.slice(0, 300).map((x) => "<tr><td class=\"ltr\">" + esc(x.p.id) + "</td><td>" + esc(x.p.name) + "</td><td>" + esc(x.change) + "</td></tr>").join("") + "</tbody></table></div></div>" +
    '<div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="impGo"' + (issues.length ? " disabled" : "") + ">تنفيذ الاستيراد</button></div></div>", true);
  $("#impGo").onclick = async () => { try { const r = await DP("products_import", { source: "rows", rows: out.map((x) => x.p) }); closeDlg(); toast("اتستورد ✓ — العدد دلوقتي " + r.after); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
}

/* ---------- product editor ---------- */
let ed = null, edNew = false;
const ed$ = (id) => $("#" + id);
function openEditor(id) {
  const p0 = id ? P.find((x) => x.id === id) : null; edNew = !p0;
  ed = p0 ? clone(p0) : { id: "", code: "", name: "", type: types()[0] || "عباية", colors: [], price: null, comparePrice: null, note: "", images: [], attrs: {}, isNew: true, video: "" };
  ed$("edTitle").textContent = edNew ? "منتج جديد" : "تعديل: " + ed.name;
  ed$("fName").value = ed.name; ed$("fCode").value = ed.code || ""; ed$("fId").value = ed.id; ed$("fId").disabled = !edNew;
  ed$("fType").innerHTML = types().map((t) => '<option value="' + esc(t) + '">' + esc(label(t)) + "</option>").join(""); ed$("fType").value = ed.type;
  ed$("fPrice").value = ed.price ?? ""; ed$("fCompare").value = ed.comparePrice ?? ""; ed$("fColors").value = ed.colors.join(" - "); ed$("fNote").value = ed.note || ""; ed$("fVideo").value = ed.video || "";
  $$("[data-attr]").forEach((el) => (el.value = (ed.attrs || {})[el.dataset.attr] || ""));
  ed$("fNew").checked = !!ed.isNew; ed$("fSold").checked = !!ed.soldOut; ed$("fHidden").checked = !!ed.hidden; ed$("fFree").checked = !!ed.freeSize; ed$("fArch").checked = !!ed.archived;
  const hasS = !!S0; $("#homeChecks").hidden = !hasS || !can("content:edit");
  if (hasS) { ed$("fRack").checked = (S.rack || []).includes(ed.id); ed$("fNewArr").checked = (S.newArrivals || []).includes(ed.id); ed$("fSeason").checked = (S.seasonPicks || []).includes(ed.id); }
  ed$("edDelete").hidden = edNew; ed$("edDelete").textContent = ed.archived ? "إلغاء الأرشفة" : "أرشفة"; ed$("edDup").hidden = edNew; ed$("edErr").hidden = true;
  const canEd = can("catalog:edit"); $$("#editor input, #editor select").forEach((el) => { if (el.id !== "fId") el.disabled = !canEd; }); ed$("edOk").hidden = !canEd;
  drawImgs(); $("#editor").hidden = false;
}
$("#editor").addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.id === "editor") $("#editor").hidden = true; });
function drawImgs() {
  ed$("fImgs").innerHTML = ed.images.map((p, k) => '<div class="img' + (k === 0 ? " main" : "") + '"><img src="' + esc(imgUrl(p)) + '" alt="">' + (k === 0 ? '<span class="lbl">الأساسية</span>' : "") + (pending[p] ? '<span class="new">' + Math.round(pending[p].size / 1024) + " KB</span>" : "") +
    '<div class="tools"><button data-l="' + k + '" title="قدّام">→</button><button data-main="' + k + '" title="الأساسية">★</button><button data-rm="' + k + '" title="شيل">🗑</button><button data-r="' + k + '" title="ورا">←</button></div></div>').join("") || '<p class="muted">مفيش صور لسه.</p>';
}
ed$("fImgs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const a = ed.images, sw = (i, j) => { if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; };
  if (b.dataset.l) sw(+b.dataset.l, +b.dataset.l - 1); if (b.dataset.r) sw(+b.dataset.r, +b.dataset.r + 1); if (b.dataset.main) a.unshift(a.splice(+b.dataset.main, 1)[0]); if (b.dataset.rm) a.splice(+b.dataset.rm, 1); drawImgs(); };
async function addFiles(files) {
  const list = Array.from(files).filter((f) => f.type.startsWith("image/")); if (!list.length) return;
  if (!ME.github) return toast("رفع الصور محتاج مفتاح GitHub", true);
  toast("بضغط " + list.length + " صورة…");
  const base = (ed.id || ed$("fId").value || "p").replace(/[^a-z0-9_-]/gi, "") || "p";
  for (const f of list) { try { ed.images.push(await processImage(f, base)); } catch (er) { toast(f.name + ": " + er.message, true); } }
  drawImgs();
}
ed$("fFiles").onchange = (e) => { addFiles(e.target.files); e.target.value = ""; };
const drop = ed$("drop");
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
function setIn(list, id, on) { S[list] = (S[list] || []).filter((x) => x !== id); if (on) S[list].push(id); }
ed$("edOk").onclick = async () => {
  const name = ed$("fName").value.trim(); if (!name) { ed$("edErr").textContent = "اكتب اسم المنتج"; ed$("edErr").hidden = false; return; }
  const pr = ed$("fPrice").value.trim(), cp = ed$("fCompare").value.trim();
  if (cp && pr && Number(cp) <= Number(pr)) { ed$("edErr").textContent = "السعر قبل الخصم لازم يكون أكبر من السعر"; ed$("edErr").hidden = false; return; }
  const prod = { ...ed, id: edNew ? ed$("fId").value.trim().toLowerCase() : ed.id, name, code: ed$("fCode").value.trim(), type: ed$("fType").value, price: pr === "" ? null : Number(pr), comparePrice: cp === "" ? null : Number(cp),
    colors: ed$("fColors").value.split(/[-،,]/).map((s) => s.trim()).filter(Boolean), note: ed$("fNote").value.trim(), video: ed$("fVideo").value.trim(),
    attrs: Object.fromEntries($$("[data-attr]").map((el) => [el.dataset.attr, el.value.trim()]).filter(([, v]) => v)),
    isNew: ed$("fNew").checked, soldOut: ed$("fSold").checked, hidden: ed$("fHidden").checked, freeSize: ed$("fFree").checked, archived: ed$("fArch").checked };
  const btn = ed$("edOk"); btn.disabled = true;
  try {
    const newImgs = Object.keys(pending).filter((k) => prod.images.includes(k) || prod.images.includes(k.replace(/-t\.webp$/, ".webp")));
    if (newImgs.length) { btn.textContent = "بنشر الصور…"; const keep = pending; pending = Object.fromEntries(newImgs.map((k) => [k, keep[k]])); await publishStatic("صور منتج " + name, true); pending = Object.fromEntries(Object.entries(keep).filter(([k]) => !newImgs.includes(k))); }
    const r = await DP("product", { product: prod });
    if (S0 && can("content:edit")) { const before = JSON.stringify(S); setIn("rack", r.product.id, ed$("fRack").checked); setIn("newArrivals", r.product.id, ed$("fNewArr").checked); setIn("seasonPicks", r.product.id, ed$("fSeason").checked); if (JSON.stringify(S) !== before) toast("اختيارات الرئيسية اتغيرت — دوس نشر فوق"); }
    $("#editor").hidden = true; toast("اتحفظ ✓ ظاهر في الموقع خلال دقيقة" + (newImgs.length ? " (الصور بعد النشر)" : "")); VIEWS.products();
  } catch (e) { ed$("edErr").textContent = errMsg(e) + (e.data && e.data.id ? " (" + e.data.id + ")" : ""); ed$("edErr").hidden = false; }
  finally { btn.disabled = false; btn.textContent = "حفظ"; }
};
ed$("edDelete").onclick = async () => { const p = P.find((x) => x.id === ed.id); try { await DP("products_bulk", { ids: [ed.id], op: p.archived ? "unarchive" : "archive" }); $("#editor").hidden = true; toast(p.archived ? "رجع من الأرشيف" : "اتأرشف (مش هيظهر في الموقع، والطلبات القديمة سليمة)"); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
ed$("edDup").onclick = async () => { try { const r = await DP("product_dup", { id: ed.id }); $("#editor").hidden = true; await loadProducts(); toast("اتعمل نسخة مخفية"); openEditor(r.id); } catch (e) { toast(errMsg(e), true); } };
