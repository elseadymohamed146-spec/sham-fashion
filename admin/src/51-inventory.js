let IF = { q: "", filter: "" }, INV = [];
const MOVE = { opening: "رصيد افتتاحي", add: "إضافة مخزون", reserve: "حجز لطلب", release: "فك حجز", sale: "بيع (اتشحن)", return: "مرتجع رجع للمخزون", damage: "تالف", damage_return: "مرتجع تالف", count: "تسوية جرد", cancel_return: "رجع بعد إلغاء" };
VIEWS.inventory = async function () {
  const hp = hashParams(); if (hp.get("filter")) { IF.filter = hp.get("filter"); history.replaceState(null, "", "#inventory"); }
  try { INV = (await D("inventory")).variants; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab === "inventory") drawInv();
};
function drawInv() {
  const ed = can("inventory:edit");
  const list = INV.filter((v) => (!IF.q || norm(v.name + " " + v.code + " " + v.sku + " " + v.color + " " + v.size).includes(norm(IF.q))) &&
    (!IF.filter || ({ tracked: v.tracked, untracked: !v.tracked, low: v.tracked && v.available > 0 && v.available <= v.min, out: v.tracked && v.available <= 0, reserved: v.reserved > 0 })[IF.filter]));
  const tr = INV.filter((v) => v.tracked);
  $("#view").innerHTML = '<div class="page-head"><h1>المخزون والمقاسات</h1><div class="acts"><button class="btn btn-light" id="mvLog">سجل الحركات</button><button class="btn btn-light" id="invExp">تصدير CSV</button>' + (ed ? '<button class="btn btn-light" id="invSync">تحديث الألوان×المقاسات من المنتجات</button>' : "") + "</div></div>" +
    '<div class="alert blue">كل لون × مقاس ليه SKU ثابت. المخزون مش متابَع لحد ما تدخل الجرد الافتتاحي، وساعتها بس الموقع بيمنع البيع لما يخلص. الحجز بيتعمل مع الطلب، والخصم لما يتسلم لشركة الشحن، والإلغاء بيرجّع الحجز.</div>' +
    '<div class="kpis"><div class="kpi"><span>ألوان×مقاسات</span><b>' + INV.length + '</b></div><div class="kpi" style="--c:#237a46"><span>متابَعة</span><b>' + tr.length + '</b></div><div class="kpi" style="--c:#093d66"><span>قطع متاحة</span><b>' + tr.reduce((s, v) => s + Math.max(0, v.available), 0) + '</b></div><div class="kpi" style="--c:#a8650f"><span>محجوزة لطلبات</span><b>' + tr.reduce((s, v) => s + v.reserved, 0) + '</b></div><div class="kpi" style="--c:#b03a2e"><span>خلصت</span><b>' + tr.filter((v) => v.available <= 0).length + "</b></div></div>" +
    '<div class="toolbar"><input id="iq" placeholder="بحث بالموديل أو الكود أو SKU أو اللون" value="' + esc(IF.q) + '"><select id="if"><option value="">الكل</option>' + [["tracked", "متابَع"], ["untracked", "مش متابَع"], ["low", "قرب يخلص"], ["out", "خلص"], ["reserved", "عليه حجز"]].map(([v, l]) => '<option value="' + v + '"' + (IF.filter === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الموديل</th><th>اللون</th><th>المقاس</th><th>SKU</th><th>متابَع</th><th class="num">الرصيد</th><th class="num">محجوز</th><th class="num">متاح</th><th class="num">حد أدنى</th><th class="num">سعر خاص</th><th></th></tr></thead><tbody>' +
    list.slice(0, 400).map((v) => '<tr><td><b>' + esc(v.name || v.productId) + "</b>" + (v.code ? ' <span class="muted">' + esc(v.code) + "</span>" : "") + "</td><td>" + esc(v.color || "—") + "</td><td>" + esc(v.size || "—") + '</td><td class="ltr muted" style="font-size:12px">' + esc(v.sku) + '</td><td><input type="checkbox" data-tr="' + esc(v.sku) + '"' + (v.tracked ? " checked" : "") + (ed ? "" : " disabled") + ' style="width:auto"></td>' +
      '<td class="num">' + (v.tracked ? v.onHand : "—") + '</td><td class="num">' + (v.reserved || "") + '</td><td class="num"><b style="color:' + (!v.tracked ? "#999" : v.available <= 0 ? "#b03a2e" : v.available <= v.min ? "#a8650f" : "#237a46") + '">' + (v.tracked ? v.available : "—") + '</b></td><td class="num">' + (ed ? '<input type="number" min="0" data-min="' + esc(v.sku) + '" value="' + v.min + '" style="width:70px">' : v.min) + '</td><td class="num">' + (ed ? '<input type="number" min="0" data-vp="' + esc(v.sku) + '" value="' + (v.price ?? "") + '" placeholder="سعر المنتج" style="width:100px">' : money(v.price)) + "</td>" +
      '<td style="white-space:nowrap">' + (ed ? '<button class="btn btn-light" data-mv="' + esc(v.sku) + '">حركة</button> ' : "") + '<button class="icon" style="display:inline-grid" data-log="' + esc(v.sku) + '" title="السجل">☰</button></td></tr>').join("") +
    (list.length > 400 ? '<tr><td colspan="11" class="muted">ظاهر أول 400 — استخدم البحث.</td></tr>' : "") + (list.length ? "" : '<tr><td colspan="11" class="muted" style="text-align:center;padding:30px">مفيش نتايج.</td></tr>') + "</tbody></table></div>";
  let t; $("#iq").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { IF.q = e.target.value.trim(); drawInv(); const el = $("#iq"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); };
  $("#if").onchange = (e) => { IF.filter = e.target.value; drawInv(); };
  const save = async (sku, patch) => { try { await DP("variant", { sku, ...patch }); Object.assign(INV.find((x) => x.sku === sku), patch); toast("اتحفظ"); } catch (e) { toast(errMsg(e), true); } };
  $$("[data-tr]").forEach((c) => (c.onchange = () => save(c.dataset.tr, { tracked: c.checked }).then(drawInv)));
  $$("[data-min]").forEach((c) => (c.onchange = () => save(c.dataset.min, { min: c.value })));
  $$("[data-vp]").forEach((c) => (c.onchange = () => save(c.dataset.vp, { price: c.value })));
  $$("[data-mv]").forEach((b) => (b.onclick = () => moveDlg(INV.find((x) => x.sku === b.dataset.mv))));
  $$("[data-log]").forEach((b) => (b.onclick = () => movesDlg(b.dataset.log)));
  $("#mvLog").onclick = () => movesDlg("");
  $("#invExp").onclick = () => csvDownload("sham-inventory", [["SKU", "product_id", "الموديل", "الكود", "اللون", "المقاس", "متابَع", "الرصيد", "محجوز", "متاح", "حد أدنى", "سعر خاص", "باركود", "مرجع خارجي"]].concat(INV.map((v) => [v.sku, v.productId, v.name, v.code, v.color, v.size, v.tracked ? 1 : 0, v.onHand, v.reserved, v.available, v.min, v.price ?? "", v.barcode || "", v.externalRef || ""])));
  if ($("#invSync")) $("#invSync").onclick = async () => { try { const r = await DP("sync_variants", {}); toast("اتحدّث: " + r.count + " لون×مقاس"); VIEWS.inventory(); } catch (e) { toast(errMsg(e), true); } };
}
function moveDlg(v) {
  dialog('<div class="modal-head"><h2>حركة مخزون — ' + esc(v.name) + " " + esc([v.color, v.size].filter(Boolean).join(" / ")) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p class="muted">الرصيد الحالي: ' + (v.tracked ? v.onHand + " · محجوز " + v.reserved : "مش متابَع") + "</p>" +
    '<div class="grid2"><div class="field"><label>نوع الحركة</label><select id="mvT"><option value="opening">رصيد افتتاحي (بيفعّل المتابعة)</option><option value="add">إضافة مخزون</option><option value="damage">تالف (بيتخصم)</option><option value="count">تسوية جرد (الرصيد الفعلي)</option></select></div><div class="field"><label>الكمية</label><input id="mvQ" type="number" min="0" value="0"></div></div><div class="field"><label>ملاحظة</label><input id="mvN"></div></div>' +
    '<div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="mvOk">تسجيل</button></div></div>');
  $("#mvOk").onclick = async () => { try { const r = await DP("stock", { sku: v.sku, type: $("#mvT").value, qty: $("#mvQ").value, note: $("#mvN").value }); closeDlg(); toast("الرصيد دلوقتي " + r.on_hand); VIEWS.inventory(); } catch (e) { toast(errMsg(e), true); } };
}
async function movesDlg(sku) {
  let m = []; try { m = (await D("movements", sku ? { sku } : null)).movements; } catch (e) { return toast(errMsg(e), true); }
  dialog('<div class="modal-head"><h2>سجل حركات المخزون' + (sku ? " — " + esc(sku) : "") + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="tbl-wrap" style="max-height:60vh"><table class="tbl"><thead><tr><th>الوقت</th>' + (sku ? "" : "<th>SKU</th>") + '<th>الحركة</th><th class="num">الكمية</th><th class="num">الرصيد بعدها</th><th class="num">محجوز</th><th>طلب</th><th>بواسطة</th><th>ملاحظة</th></tr></thead><tbody>' +
    (m.length ? m.map((x) => "<tr><td>" + dt(x.at) + "</td>" + (sku ? "" : '<td class="ltr" style="font-size:12px">' + esc(x.sku) + "</td>") + "<td>" + (MOVE[x.type] || x.type) + '</td><td class="num">' + x.qty + '</td><td class="num">' + (x.on_hand_after ?? "") + '</td><td class="num">' + (x.reserved_after ?? "") + "</td><td>" + (x.order_id ? "#" + x.order_id : "") + "</td><td>" + esc(x.actor || "") + "</td><td>" + esc(x.note || "") + "</td></tr>").join("") : '<tr><td colspan="9" class="muted">مفيش حركات.</td></tr>') + "</tbody></table></div></div>", true);
}
