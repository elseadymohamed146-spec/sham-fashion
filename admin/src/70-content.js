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

VIEWS.home = viewHome; VIEWS.store = viewStore; VIEWS.sizes = viewSizes; VIEWS.categories = viewCategories; VIEWS.advanced = viewAdvanced; VIEWS.shipping = viewShipping;
  function viewHome() {
    const H = S.hero || (S.hero = {});
    $("#view").innerHTML = '<div class="page-head"><h1>تعديل الواجهة</h1></div>' +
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
    const T = S.theme || (S.theme = { navy: "#093d66", copper: "#a87a58", cream: "#f7f2ea" });
    const sw = (k, l) => '<div class="field"><label>' + l + '</label><div class="swatch"><input type="color" data-color="' + k + '" value="' + esc(T[k]) + '"><input data-k="theme.' + k + '" value="' + esc(T[k]) + '" dir="ltr" style="max-width:130px"></div></div>';
    $("#view").innerHTML = '<div class="page-head"><h1>الألوان وبيانات المتجر</h1></div>' +
      '<div class="card"><h3>ألوان المتجر</h3><div class="grid2">' + sw("navy", "اللون الأساسي (الكحلي)") + sw("copper", "لون الزراير (النحاسي)") + sw("cream", "لون الخلفية") + '</div><button class="btn btn-light" id="resetTheme">رجّع الألوان الأصلية</button></div>' +
      '<div class="card"><h3>اسم المتجر</h3><div class="grid2">' + field("الاسم", "name", S.name) + field("الجملة التعريفية", "tagline", S.tagline) + "</div></div>" +
      '<div class="card"><h3>التواصل</h3><div class="grid2">' +
        field("رقم الواتساب (دولي)", "whatsapp", S.whatsapp, { ltr: true, hint: "مثلاً 201501008189" }) + field("رقم الواتساب (للعرض)", "phoneDisplay", S.phoneDisplay, { ltr: true }) +
        field("الإيميل", "email", S.email, { ltr: true }) + field("العملة", "currency", S.currency) +
        field("لينك فيسبوك", "facebook", S.facebook, { ltr: true }) + field("لينك إنستجرام", "instagram", S.instagram, { ltr: true }) + "</div></div>" +
      '<div class="card"><h3>الدفع والسياسات</h3>' + lines("طرق الدفع", "payment", S.payment) + lines("الاستبدال والاسترجاع", "policy", S.policy) +
        '<label class="checks"><input type="checkbox" id="rvOn"' + (S.reviewsEnabled !== false ? " checked" : "") + '> إظهار آراء الزباين وفورم التقييم في صفحة الموديل</label></div>';
    bindFields($("#view"), ["payment", "policy"]);
    $$("[data-color]").forEach((el) => el.addEventListener("input", () => { S.theme[el.dataset.color] = el.value; $('[data-k="theme.' + el.dataset.color + '"]').value = el.value; markDirty(); }));
    $$('[data-k^="theme."]').forEach((el) => el.addEventListener("input", () => { if (/^#[0-9a-f]{6}$/i.test(el.value)) $('[data-color="' + el.dataset.k.slice(6) + '"]').value = el.value; }));
    $("#resetTheme").onclick = () => { S.theme = { navy: "#093d66", copper: "#a87a58", cream: "#f7f2ea" }; markDirty(); viewStore(); };
    $("#rvOn").onchange = (e) => { S.reviewsEnabled = e.target.checked; markDirty(); };
  }
  function viewSizes() {
    $("#view").innerHTML = '<div class="page-head"><h1>المقاسات والأسئلة</h1></div>' +
      '<div class="card"><h3>اختيارات المقاس</h3>' + lines("المقاسات اللي بتظهر للزبونة", "sizes", S.sizes) + "</div>" +
      tableEditor("جدول المقاسات", "sizeChart", [{ k: "size", l: "المقاس" }, { k: "weight", l: "الوزن" }, { k: "width", l: "العرض من الباط للباط" }, { k: "note", l: "ملاحظة" }], { size: "", weight: "", width: "", note: "" }) +
      tableEditor("الأسئلة الشائعة", "faq", [{ k: "q", l: "السؤال" }, { k: "a", l: "الإجابة", area: true, w: "2fr" }], { q: "", a: "" });
    bindFields($("#view"), ["sizes"]); bindTables($("#view"), viewSizes);
  }
  function viewCategories() {
    $("#view").innerHTML = '<div class="page-head"><h1>الأقسام</h1></div><p class="muted">"النوع" هو اللي بيتربط بيه المنتج، و"الاسم" هو اللي بيظهر في القائمة. القسم اللي عليه منتجات مقفول ضد الحذف 🔒، وتقدر تغيّر اسمه عادي.</p>' +
      tableEditor("الأقسام بالترتيب", "categories", [{ k: "type", l: "النوع (مثلاً عباية)" }, { k: "label", l: "الاسم في القائمة (مثلاً عبايات)" }, { k: "labelEn", l: "English name" }], { type: "", label: "", labelEn: "" });
    (S.categories || []).forEach((c, i) => { const n = P.filter((p) => p.type === c.type && !p.archived).length; const del = $('[data-table="categories"] [data-del="' + i + '"]'); const typ = $('[data-table="categories"] [data-t="' + i + '"][data-c="type"]');
      if (n) { if (del) { del.disabled = true; del.textContent = "🔒"; del.title = n + " منتج على القسم ده"; } if (typ) { typ.disabled = true; typ.title = "مقفول: عليه " + n + " منتج"; } } });
    bindTables($("#view"), viewCategories);
  }
  function viewAdvanced() {
    $("#view").innerHTML = '<div class="page-head"><h1>متقدم</h1></div>' +
      '<div class="card"><h3>الكود</h3><p>الكود كله على حسابك في GitHub وإنت صاحبه: <a href="https://github.com/' + OWNER + "/" + REPO + '" target="_blank" rel="noopener">github.com/' + OWNER + "/" + REPO + "</a>. المنتجات والطلبات والمخزون في قاعدة البيانات، وتصميم الموقع والصور في GitHub.</p></div>" +
      '<div class="card"><h3>إعدادات الموقع (JSON)</h3><p class="muted">للتعديلات الكبيرة. أي غلطة في الصيغة بتتمنع قبل التطبيق.</p><div class="field"><textarea class="code" id="rawS"></textarea></div>' +
      '<button class="btn btn-dark" id="applyRaw">تطبيق</button> <span class="err" id="rawErr" hidden></span></div>';
    $("#rawS").value = JSON.stringify(S, null, 1);
    $("#applyRaw").onclick = () => { try { const ns = JSON.parse($("#rawS").value); if (typeof ns !== "object" || Array.isArray(ns)) throw new Error("لازم يكون كائن { ... }"); S = ns; markDirty(); $("#rawErr").hidden = true; toast("اتطبق — دوس نشر"); } catch (e) { $("#rawErr").textContent = "في غلطة: " + e.message; $("#rawErr").hidden = false; } };
  }
  function viewShipping() {
    if (!S.governorates) S.governorates = []; if (!S.shippingCompanies) S.shippingCompanies = [];
    $("#view").innerHTML = '<div class="page-head"><h1>الشحن والمحافظات</h1></div>' +
      '<div class="alert blue">المصاريف دي بتظهر للزبونة في السلة أول ما تختار المحافظة والمدينة، والسيرفر بيحسبها تاني ساعة الطلب. لو الخانة فاضية، بيظهر "يتأكد على الواتساب".</div>' +
      '<div class="card"><h3>إعدادات عامة</h3><div class="grid2">' + field("شحن مجاني للطلبات من (ج.م، فاضي = مفيش)", "freeShippingOver", S.freeShippingOver ?? "") + field("مدة حجز المخزون للطلب الجديد (ساعات)", "reserveHours", S.reserveHours ?? 48) + "</div></div>" +
      '<div class="card"><h3>المحافظات والمدن</h3><div class="toolbar"><input id="allFee" type="number" min="0" placeholder="سعر واحد لكل المحافظات" style="max-width:240px;flex:0 1 auto"><button class="btn btn-light" id="applyAll">طبّق على الكل</button><button class="btn btn-light" id="addGov">+ محافظة</button></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>المحافظة</th><th>مصاريف الشحن (ج.م)</th><th>مدة التوصيل</th><th>المدن/المناطق (اختياري، سعر خاص: اسم=سعر)</th><th>متاحة</th></tr></thead><tbody>' +
      S.governorates.map((g, i) => "<tr><td><input data-g=\"" + i + "\" data-gk=\"name\" value=\"" + esc(g.name) + "\"></td><td><input type=\"number\" min=\"0\" data-g=\"" + i + "\" data-gk=\"fee\" value=\"" + esc(g.fee ?? "") + "\" placeholder=\"يتأكد\"></td><td><input data-g=\"" + i + "\" data-gk=\"days\" value=\"" + esc(g.days || "") + "\"></td><td><input data-g=\"" + i + "\" data-gk=\"cities\" value=\"" + esc((g.cities || []).map((c) => c.name + (c.fee !== "" && c.fee != null ? "=" + c.fee : "")).join("، ")) + "\" placeholder=\"مدينة نصر، التجمع=80\"></td><td><input type=\"checkbox\" data-g=\"" + i + "\" data-gk=\"active\"" + (g.active !== false ? " checked" : "") + " style=\"width:auto\"></td></tr>").join("") + "</tbody></table></div></div>" +
      tableEditor("شركات الشحن", "shippingCompanies", [{ k: "name", l: "اسم الشركة" }, { k: "phone", l: "رقم التواصل" }, { k: "track", l: "لينك تتبع (اختياري)" }, { k: "active", l: "شغالة (1/0)", w: "90px" }], { name: "", phone: "", track: "", active: "1" }) +
      '<div class="card"><h3>كلام الشحن في الموقع</h3>' + lines("سطور الشحن اللي بتظهر في صفحة المنتج والمعلومات", "shipping", S.shipping) + "</div>";
    $$("[data-g]").forEach((el) => el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
      const g = S.governorates[+el.dataset.g], k = el.dataset.gk;
      if (k === "active") g.active = el.checked; else if (k === "fee") g.fee = el.value === "" ? "" : Number(el.value);
      else if (k === "cities") g.cities = el.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean).map((x) => { const [n, f] = x.split("="); return { name: n.trim(), fee: f === undefined || f.trim() === "" ? "" : Number(f) }; });
      else g[k] = el.value;
      markDirty();
    }));
    $("#applyAll").onclick = () => { const v = $("#allFee").value; if (v === "") return; S.governorates.forEach((g) => (g.fee = Number(v))); markDirty(); viewShipping(); };
    $("#addGov").onclick = () => { S.governorates.push({ name: "محافظة جديدة", fee: "", days: "", active: true, cities: [] }); markDirty(); viewShipping(); };
    bindFields($("#view"), ["shipping"]); bindTables($("#view"), viewShipping);
    $$('[data-k="freeShippingOver"],[data-k="reserveHours"]').forEach((el) => el.addEventListener("input", () => { S[el.dataset.k] = el.value === "" ? null : Number(el.value); markDirty(); }));
  }
