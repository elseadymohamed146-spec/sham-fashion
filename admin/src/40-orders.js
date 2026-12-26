let FLOW = null, OF = { status: "all", channel: "", gov: "", q: "", from: "", to: "", offset: 0 }, OLIST = [], OSEL = new Set();
async function flow() { if (!FLOW) FLOW = (await D("meta")).flow; return FLOW; }
VIEWS.orders = async function () {
  const hp = hashParams(); ["status", "from", "to", "channel"].forEach((k) => { if (hp.get(k)) OF[k] = hp.get(k); }); if (hp.toString()) history.replaceState(null, "", "#orders");
  await flow();
  $("#view").innerHTML = '<div class="page-head"><h1>الطلبات</h1></div><p class="muted">جاري التحميل…</p>';
  let d; try { d = await D("orders", { ...OF, limit: 50 }); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "orders") return;
  OLIST = d.orders; OSEL.clear();
  const all = Object.values(d.counts).reduce((s, x) => s + x, 0);
  const govs = (S.governorates || []).map((g) => g.name);
  $("#view").innerHTML = '<div class="page-head"><h1>الطلبات <span class="muted">(' + d.total + ')</span></h1><div class="acts">' +
    (can("orders:export") ? '<button class="btn btn-light" id="oExp">تصدير Excel</button><button class="btn btn-light" id="oCourier">ملف شركة الشحن</button>' : "") + (can("orders:edit") ? '<button class="btn btn-dark" id="oManual">+ طلب يدوي</button>' : "") + "</div></div>" +
    '<div class="chips"><button class="chip' + (OF.status === "all" ? " on" : "") + '" data-f="all">الكل<b>' + all + "</b></button>" + Object.keys(STATUS).map((s) => '<button class="chip' + (OF.status === s ? " on" : "") + '" data-f="' + s + '">' + STATUS[s].l + "<b>" + (d.counts[s] || 0) + "</b></button>").join("") + "</div>" +
    '<div class="toolbar"><input id="oQ" placeholder="رقم الطلب أو الموبايل أو الاسم" value="' + esc(OF.q) + '"><select id="oCh"><option value="">كل المصادر</option>' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (OF.channel === k ? " selected" : "") + ">" + v + "</option>").join("") + "</select>" +
    '<select id="oGov"><option value="">كل المحافظات</option>' + govs.map((g) => "<option" + (OF.gov === g ? " selected" : "") + ">" + esc(g) + "</option>").join("") + '</select><input type="date" id="oFrom" value="' + OF.from + '" title="من"><input type="date" id="oTo" value="' + OF.to + '" title="لحد"></div>' +
    '<div class="sel-bar" id="selBar" hidden><b id="selN"></b> طلب متحدد: <select id="bulkSt"><option value="">غيّر الحالة إلى…</option>' + Object.entries(STATUS).map(([k, v]) => '<option value="' + k + '">' + v.l + "</option>").join("") + '</select><button class="btn btn-dark" id="bulkGo">تطبيق</button><button class="btn btn-light" id="bulkPrint">طباعة أوراق التجهيز</button><button class="btn btn-light" id="bulkLabel">طباعة ملصقات الشحن</button></div>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th><input type="checkbox" id="selAll"></th><th>رقم</th><th>التاريخ</th><th>العميلة</th><th>المحافظة</th><th>القطع</th><th class="num">الإجمالي</th><th>الدفع</th><th>المصدر</th><th>الحالة</th></tr></thead><tbody>' +
    (OLIST.length ? OLIST.map((o) => '<tr class="click" data-order="' + o.id + '"><td><input type="checkbox" data-sel="' + o.id + '"></td><td class="ltr"><b>#' + o.id + "</b>" + (o.waOpenedAt ? ' <span title="العميلة فتحت الواتساب">💬</span>' : "") + "</td><td>" + dt(o.created) + "</td><td>" + esc(o.customer.name || "—") + '<br><span class="muted ltr">' + esc(o.customer.phone || "") + "</span></td><td>" + esc(o.customer.gov || "—") + "</td><td>" + o.items.reduce((s, l) => s + l.qty, 0) + '</td><td class="num">' + money(o.total) + (o.hasAsk ? '<br><span class="muted">+ سعر يتأكد</span>' : "") + "</td><td>" + esc(o.pay || "—") + "</td><td>" + (CHANNEL[o.channel] || o.channel) + "</td><td>" + stBadge(o.status) + "</td></tr>").join("")
      : '<tr><td colspan="10" class="muted" style="text-align:center;padding:30px">مفيش طلبات بالفلاتر دي.</td></tr>') + "</tbody></table></div>" +
    '<div class="pager">' + (OF.offset > 0 ? '<button class="btn btn-light" id="pPrev">السابق</button>' : "") + '<span class="muted">' + (d.total ? OF.offset + 1 + "–" + Math.min(OF.offset + 50, d.total) + " من " + d.total : "") + "</span>" + (OF.offset + 50 < d.total ? '<button class="btn btn-light" id="pNext">التالي</button>' : "") + "</div>";
  const re = () => { OF.offset = 0; VIEWS.orders(); };
  $$(".chip").forEach((b) => (b.onclick = () => { OF.status = b.dataset.f; re(); }));
  let t; $("#oQ").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { OF.q = e.target.value.trim(); re(); }, 400); };
  $("#oCh").onchange = (e) => { OF.channel = e.target.value; re(); }; $("#oGov").onchange = (e) => { OF.gov = e.target.value; re(); };
  $("#oFrom").onchange = (e) => { OF.from = e.target.value; re(); }; $("#oTo").onchange = (e) => { OF.to = e.target.value; re(); };
  if ($("#pPrev")) $("#pPrev").onclick = () => { OF.offset -= 50; VIEWS.orders(); }; if ($("#pNext")) $("#pNext").onclick = () => { OF.offset += 50; VIEWS.orders(); };
  const selUpd = () => { $("#selBar").hidden = !OSEL.size; $("#selN").textContent = OSEL.size; };
  $(".tbl tbody").onclick = (e) => { const cb = e.target.closest("[data-sel]"); if (cb) { cb.checked ? OSEL.add(cb.dataset.sel) : OSEL.delete(cb.dataset.sel); selUpd(); return; } const r = e.target.closest("[data-order]"); if (r) openOrder(r.dataset.order); };
  $("#selAll").onchange = (e) => { $$("[data-sel]").forEach((c) => { c.checked = e.target.checked; e.target.checked ? OSEL.add(c.dataset.sel) : OSEL.delete(c.dataset.sel); }); selUpd(); };
  $("#bulkGo").onclick = async () => {
    const st = $("#bulkSt").value; if (!st) return;
    let reason = ""; if (st === "cancelled") { reason = await ask("سبب الإلغاء", "السبب"); if (!reason) return; }
    if (!confirm("تغيير حالة " + OSEL.size + " طلب إلى \"" + STATUS[st].l + "\"؟ الطلبات اللي الانتقال فيها مش مسموح هتتساب.")) return;
    try { const r = await DP("orders_bulk", { ids: [...OSEL], status: st, reason }); const okN = r.results.filter((x) => x.ok).length; toast(okN + " اتغيّرت" + (okN < r.results.length ? " — " + (r.results.length - okN) + " مش مسموح" : "")); VIEWS.orders(); refreshBell(); }
    catch (e) { toast(errMsg(e), true); }
  };
  $("#bulkPrint").onclick = () => printDocs(OLIST.filter((o) => OSEL.has(o.id)), "picking");
  $("#bulkLabel").onclick = () => printDocs(OLIST.filter((o) => OSEL.has(o.id)), "label");
  if ($("#oExp")) $("#oExp").onclick = () => exportOrders(OF);
  if ($("#oCourier")) $("#oCourier").onclick = () => exportOrders(OF, true);
  if ($("#oManual")) $("#oManual").onclick = manualOrder;
};
async function exportOrders(filters, courier) {
  try {
    const d = await D("orders_export", { ...filters, status: filters.status || "all" });
    if (courier) {
      csvDownload("sham-courier", [["رقم الطلب", "اسم المستلم", "الموبايل", "المحافظة", "العنوان", "عدد القطع", "المحتوى", "مبلغ التحصيل", "ملاحظات"]].concat(d.orders.filter((o) => ["confirmed", "preparing", "ready"].includes(o.status)).map((o) =>
        [o.id, o.customer.name, o.customer.phone, o.customer.gov, o.customer.addr, o.items.reduce((s, l) => s + l.qty, 0), o.items.map((l) => l.name + " " + [l.color, l.size].filter(Boolean).join("/") + " ×" + l.qty).join(" | "), o.cod || 0, o.customer.notes || ""])));
      return;
    }
    csvDownload("sham-orders", [["رقم الطلب", "التاريخ", "الحالة", "المصدر", "الاسم", "الموبايل", "المحافظة", "العنوان", "الدفع", "SKU", "القطع", "المجموع", "الخصم", "الكوبون", "الشحن", "الإجمالي", "مطلوب تحصيله", "تم تحصيله", "تم توريده", "شركة الشحن", "رقم الشحنة", "سبب الإلغاء"]].concat(d.orders.map((o) =>
      [o.id, new Date(o.created).toLocaleString("en-GB"), STATUS[o.status].l, CHANNEL[o.channel] || o.channel, o.customer.name, o.customer.phone, o.customer.gov, o.customer.addr, o.pay, o.items.map((l) => l.sku).join(" | "),
        o.items.map((l) => l.name + (l.code ? " (" + l.code + ")" : "") + " " + [l.color, l.size].filter(Boolean).join("/") + " ×" + l.qty).join(" | "), o.sub, o.discount, o.coupon || "", o.shipping ?? "", o.total, o.cod, o.collected, o.remitted, o.company || "", o.tracking || "", o.cancelReason || ""])));
  } catch (e) { toast(errMsg(e), true); }
}
const waTo = (phone, text) => "https://wa.me/2" + String(phone || "").replace(/^\+?2?/, "") + "?text=" + encodeURIComponent(text);
function waTemplate(o) {
  const nm = (o.customer.name || "").split(" ")[0], tot = money(o.total) + (o.hasAsk ? " + قطع سعرها هيتأكد" : "");
  const T = { new: "استلمنا طلبك رقم #" + o.id + " من شام فاشون، وهنأكده معاكي حالاً.", pending: "طلبك رقم #" + o.id + " محتاج تأكيد منك. ممكن تأكدي العنوان والمقاس؟", confirmed: "طلبك رقم #" + o.id + " من شام فاشون اتأكد. الإجمالي " + tot + ".",
    preparing: "طلبك رقم #" + o.id + " بيتجهز دلوقتي.", ready: "طلبك رقم #" + o.id + " جاهز وهيتسلم لشركة الشحن قريب.", shipped: "طلبك رقم #" + o.id + " اتسلم لشركة الشحن" + (o.company ? " (" + o.company + ")" : "") + (o.tracking ? "، رقم الشحنة " + o.tracking : "") + ".",
    transit: "طلبك رقم #" + o.id + " في الطريق ليكي. خلي موبايلك جنبك عشان المندوب.", delivered: "نتمنى الطلب يكون عجبك. يسعدنا تكتبي رأيك في الموديل على الموقع.", failed: "المندوب ماقدرش يوصلك لطلب #" + o.id + ". تحبي نعيد الشحن إمتى؟",
    cancelled: "طلبك رقم #" + o.id + " اتلغى. لو حابة تطلبي تاني إحنا موجودين.", returned: "استلمنا المرتجع الخاص بطلب #" + o.id + ".", exchange: "استلمنا طلب الاستبدال لطلب #" + o.id + "، وهنرتب معاكي." };
  return "أهلاً " + nm + "، " + (T[o.status] || T.new);
}
async function openOrder(id) {
  let o; try { o = (await D("order", { id })).order; await flow(); } catch (e) { return toast(errMsg(e), true); }
  const ed = can("orders:edit"), companies = S.shippingCompanies || [], next = FLOW[o.status] || [];
  const box = dialog('<div class="modal-head"><h2>طلب <span class="ltr">#' + o.id + "</span> " + stBadge(o.status) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<p class="muted">' + dt(o.created) + " · المصدر: " + (CHANNEL[o.channel] || o.channel) + (o.coupon ? " · كوبون " + esc(o.coupon) : "") + (o.waOpenedAt ? " · العميلة فتحت الواتساب " + dt(o.waOpenedAt) : " · العميلة ماافتحتش الواتساب لسه") + " · المخزون: " + ({ none: "مش متابَع", held: "محجوز", fixed: "محجوز (مؤكد)", deducted: "اتخصم", released: "الحجز اتفك", restocked: "رجع للمخزون" }[o.reservation] || o.reservation) + "</p>" +
    '<div class="grid-2"><div class="panel" style="margin:0"><h3>العميلة</h3><div class="field"><label>الاسم</label><input id="oName" value="' + esc(o.customer.name) + '"></div><div class="field"><label>الموبايل</label><input id="oPhone" dir="ltr" value="' + esc(o.customer.phone) + '"></div>' +
      '<div class="grid2"><div class="field"><label>المحافظة</label><input id="oGov" value="' + esc(o.customer.gov) + '"></div><div class="field"><label>الدفع</label><input id="oPay" value="' + esc(o.customer.pay) + '"></div></div><div class="field"><label>العنوان</label><textarea id="oAddr" rows="2">' + esc(o.customer.addr) + "</textarea></div>" +
      (o.customer.notes ? "<p><b>ملاحظات العميلة:</b> " + esc(o.customer.notes) + "</p>" : "") + "</div>" +
    '<div class="panel" style="margin:0"><h3>الحالة والشحن</h3><div class="field"><label>الحالة</label><select id="oStatus"><option value="' + o.status + '">' + STATUS[o.status].l + " (الحالية)</option>" + next.map((k) => '<option value="' + k + '">← ' + STATUS[k].l + "</option>").join("") + "</select></div>" +
      '<div class="field" id="reasonBox" hidden><label>السبب</label><input id="oReason" placeholder="مثلاً: العميلة اعتذرت، رقم غلط، المقاس…"></div>' +
      '<div class="grid2"><div class="field"><label>شركة الشحن</label><select id="oCompany"><option value="">—</option>' + companies.map((c) => "<option" + (c.name === o.company ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + (o.company && !companies.some((c) => c.name === o.company) ? "<option selected>" + esc(o.company) + "</option>" : "") + '</select></div><div class="field"><label>رقم الشحنة</label><input id="oTrack" dir="ltr" value="' + esc(o.tracking || "") + '"></div></div>' +
      '<div class="field"><label>ملاحظة داخلية</label><textarea id="oNote" rows="2">' + esc(o.note || "") + "</textarea></div>" +
      '<ul class="timeline">' + o.history.map((h) => "<li>" + (STATUS[h.status] || { l: h.status }).l + ' <span class="muted">' + dt(h.at) + " · " + esc(h.by) + (h.note ? " · " + esc(h.note) : "") + "</span></li>").join("") + "</ul></div></div>" +
    '<h3 style="margin-top:16px">القطع</h3><div class="ord-items">' + o.items.map((l, i) => '<div class="ord-item">' + (l.image ? '<img src="' + esc(imgUrl(thumbOf(l.image))) + '" alt="" onerror="this.src=\'/' + esc(l.image) + '\'">' : '<div class="ph"></div>') + "<div><b>" + esc(l.name) + "</b>" + (l.code ? ' <span class="muted">كود ' + esc(l.code) + "</span>" : "") + '<div class="muted">' + [l.color, l.size, l.age && "سن " + l.age, "عدد " + l.qty].filter(Boolean).map(esc).join(" · ") + '</div><div class="muted ltr" style="font-size:11px">' + esc(l.sku || "") + '</div></div><div><input type="number" min="0" data-price="' + i + '" value="' + (l.price ?? "") + '" placeholder="السعر"' + (ed ? "" : " disabled") + '><span class="muted"> للقطعة</span></div></div>').join("") + "</div>" +
    '<div class="grid-2"><div class="panel" style="margin:0"><h3>التحصيل</h3><div class="grid2"><div class="field"><label>مطلوب تحصيله (COD)</label><input id="oCod" type="number" min="0" value="' + o.cod + '"></div><div class="field"><label>مصاريف شركة الشحن</label><input id="oCFee" type="number" min="0" value="' + o.courierFee + '"></div></div><p class="muted">تم تحصيله: ' + money(o.collected) + " · تم توريده: " + money(o.remitted) + "</p></div>" +
    '<div class="sum"><div><span>المجموع</span><span id="sSub"></span></div><div><span>الخصم</span><input id="oDisc" type="number" min="0" value="' + (o.discount || 0) + '" style="width:110px"></div><div><span>الشحن</span><input id="oShip" type="number" min="0" value="' + (o.shipping ?? "") + '" placeholder="يتأكد" style="width:110px"></div><div class="t"><span>الإجمالي</span><span id="sTot"></span></div></div></div>' +
    '</div><div class="modal-foot"><div>' + (isOwner() && o.status === "cancelled" ? '<button class="btn btn-danger" id="oDel">حذف</button>' : "") + '<button class="btn btn-light" id="oPrint">فاتورة</button><button class="btn btn-light" id="oPick">ورقة تجهيز</button><button class="btn btn-light" id="oLabel">ملصق شحنة</button>' + (can("returns:edit") && ["delivered", "exchange"].includes(o.status) ? '<button class="btn btn-light" id="oRet">مرتجع/استبدال</button>' : "") + '</div><div><a class="btn wa-btn" id="oWa" target="_blank" rel="noopener">واتساب للعميلة</a>' + (ed ? '<button class="btn btn-dark" id="oSave">حفظ</button>' : "") + "</div></div>", true);
  if (!ed) $$("input,select,textarea", box).forEach((el) => (el.disabled = true));
  const calc = () => {
    const prices = $$("[data-price]", box).map((el) => (el.value === "" ? null : Number(el.value)));
    const sub = o.items.reduce((s, l, i) => s + (prices[i] || 0) * l.qty, 0), disc = Number($("#oDisc").value) || 0, ship = $("#oShip").value === "" ? 0 : Number($("#oShip").value);
    $("#sSub").textContent = money(sub); $("#sTot").textContent = money(sub - disc + ship) + (prices.some((p) => p == null) ? " + سعر يتأكد" : "");
    $("#reasonBox").hidden = !["cancelled", "failed", "returned", "exchange"].includes($("#oStatus").value);
    $("#oWa").href = waTo($("#oPhone").value, waTemplate({ ...o, status: $("#oStatus").value, company: $("#oCompany").value, tracking: $("#oTrack").value, total: sub - disc + ship, hasAsk: prices.some((p) => p == null), customer: { ...o.customer, name: $("#oName").value } }));
  };
  box.addEventListener("input", calc); box.addEventListener("change", calc); calc();
  if ($("#oSave")) $("#oSave").onclick = async () => {
    const st = $("#oStatus").value;
    if (st === "cancelled" && !$("#oReason").value.trim()) return toast("اكتب سبب الإلغاء", true);
    const btn = $("#oSave"); btn.disabled = true;
    try {
      await DP("order", { id: o.id, status: st, reason: $("#oReason").value, company: $("#oCompany").value, tracking: $("#oTrack").value, note: $("#oNote").value, discount: $("#oDisc").value, shipping: $("#oShip").value, cod: $("#oCod").value, courierFee: $("#oCFee").value,
        prices: $$("[data-price]", box).map((el) => el.value), customer: { name: $("#oName").value, phone: $("#oPhone").value, gov: $("#oGov").value, addr: $("#oAddr").value, pay: $("#oPay").value, notes: o.customer.notes } });
      toast("اتحفظ ✓"); closeDlg(); if (tab === "orders" || tab === "dashboard") render(); refreshBell();
    } catch (e) { toast(errMsg(e), true); btn.disabled = false; }
  };
  $("#oPrint").onclick = () => printDocs([o], "invoice"); $("#oPick").onclick = () => printDocs([o], "picking"); $("#oLabel").onclick = () => printDocs([o], "label");
  if ($("#oRet")) $("#oRet").onclick = async () => { try { await DP("return", { orderId: o.id, type: "return", reason: "" }); closeDlg(); goTab("returns"); } catch (e) { toast(errMsg(e), true); } };
  if ($("#oDel")) $("#oDel").onclick = async () => { const r = await ask("حذف الطلب #" + o.id + " نهائياً", "سبب الحذف (هيتسجل في سجل النشاط)", "حذف"); if (!r) return; try { await api("/api/data?a=order&id=" + o.id + "&reason=" + encodeURIComponent(r), { method: "DELETE" }); toast("اتمسح"); render(); } catch (e) { toast(errMsg(e), true); } };
}
function printDocs(list, kind) {
  if (!list.length) return toast("اختار طلبات الأول", true);
  const w = window.open("", "_blank"); if (!w) return toast("المتصفح منع فتح نافذة الطباعة", true);
  const logo = location.origin + "/images/logo-navy.png", name = esc(S.name || "شام فاشون");
  const page = (o) => {
    const items = o.items.map((l) => "<tr><td>" + esc(l.name) + (l.code ? " — كود " + esc(l.code) : "") + "<br><small>" + [l.color, l.size, l.age && "سن " + l.age, l.sku].filter(Boolean).map(esc).join(" · ") + "</small></td><td>" + l.qty + "</td>" + (kind === "invoice" ? "<td>" + (l.price == null ? "يتأكد" : money(l.price)) + "</td><td>" + (l.price == null ? "—" : money(l.price * l.qty)) + "</td>" : "<td>☐</td>") + "</tr>").join("");
    if (kind === "label") return '<div class="label"><div class="lh"><img src="' + logo + '" height="40"><b>#' + o.id + '</b></div><p class="big">' + esc(o.customer.name) + '</p><p class="big ltr">' + esc(o.customer.phone) + "</p><p>" + esc(o.customer.gov) + " — " + esc(o.customer.addr) + "</p><p>القطع: " + o.items.reduce((s, l) => s + l.qty, 0) + "</p><p class=\"big\">التحصيل: " + money(o.cod || 0) + "</p>" + (o.company ? "<p>" + esc(o.company) + " " + esc(o.tracking || "") + "</p>" : "") + "</div>";
    return '<section><div class="top"><div><h1>' + (kind === "invoice" ? "فاتورة" : "ورقة تجهيز") + " #" + o.id + "</h1><div>" + name + " — واتساب " + esc(S.phoneDisplay || "") + '</div></div><img src="' + logo + '" height="56"></div>' +
      "<p><b>التاريخ:</b> " + day(o.created) + "<br><b>العميلة:</b> " + esc(o.customer.name) + " — " + esc(o.customer.phone) + "<br><b>العنوان:</b> " + esc(o.customer.gov) + " — " + esc(o.customer.addr) + "<br><b>الدفع:</b> " + esc(o.customer.pay || o.pay || "") + "</p>" +
      "<table><thead><tr><th>الموديل</th><th>العدد</th>" + (kind === "invoice" ? "<th>السعر</th><th>الإجمالي</th>" : "<th>اتجهز</th>") + "</tr></thead><tbody>" + items + "</tbody></table>" +
      (kind === "invoice" ? '<div class="tot"><div><span>المجموع</span><span>' + money(o.sub) + "</span></div>" + (o.discount ? "<div><span>الخصم</span><span>− " + money(o.discount) + "</span></div>" : "") + "<div><span>الشحن</span><span>" + (o.shipping == null ? "يتأكد" : money(o.shipping)) + '</span></div><div class="big"><span>الإجمالي</span><span>' + money(o.total) + (o.hasAsk ? " + سعر يتأكد" : "") + "</span></div></div>" : (o.customer.notes ? "<p><b>ملاحظات:</b> " + esc(o.customer.notes) + "</p>" : "")) + "</section>";
  };
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' + name + '</title><style>body{font-family:Tajawal,Arial,sans-serif;color:#1b1b1d;margin:0}section{padding:26px;page-break-after:always}h1{color:#093d66;margin:0}table{width:100%;border-collapse:collapse;margin:14px 0}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:right}th{background:#f7f2ea}.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #a87a58;padding-bottom:10px}.tot{max-width:280px;margin-inline-start:auto}.tot div{display:flex;justify-content:space-between;padding:3px 0}.big{font-weight:700;font-size:18px}.label{width:100mm;min-height:140mm;border:2px dashed #333;margin:8mm;padding:6mm;page-break-after:always;box-sizing:border-box}.label p{margin:6px 0}.lh{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #333;padding-bottom:6px}.lh b{font-size:24px}.ltr{direction:ltr;text-align:right}</style></head><body>' + list.map(page).join("") + "<script>onload=()=>print()<\/script></body></html>");
  w.document.close();
}
function manualOrder() {
  const govs = (S.governorates || []).map((g) => g.name), active = P.filter((p) => !p.archived);
  const opts = active.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.name) + (p.code ? " — " + esc(p.code) : "") + "</option>").join("");
  const idem = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  dialog('<div class="modal-head"><h2>طلب يدوي</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p class="muted">لطلب جالك على السوشيال أو التليفون أو في المحل. بيحجز المخزون وبيدخل في التقارير.</p>' +
    '<div class="grid2"><div class="field"><label>الاسم</label><input id="mName"></div><div class="field"><label>الموبايل</label><input id="mPhone" dir="ltr"></div>' +
    '<div class="field"><label>المحافظة</label><select id="mGov"><option value="">—</option>' + govs.map((g) => "<option>" + esc(g) + "</option>").join("") + '</select></div><div class="field"><label>المصدر</label><select id="mCh">' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (k === "whatsapp" ? " selected" : "") + ">" + v + "</option>").join("") + "</select></div>" +
    '<div class="field"><label>طريقة الدفع</label><select id="mPay">' + (S.payment || []).map((p) => "<option>" + esc(p) + "</option>").join("") + '</select></div><div class="field"><label>العنوان</label><input id="mAddr"></div></div>' +
    '<h3>القطع</h3><div id="mItems" class="rows"></div><button class="btn btn-light add-row" id="mAdd">+ قطعة</button>' +
    '<div class="grid2"><div class="field"><label>الشحن</label><input id="mShip" type="number" min="0"></div><div class="field"><label>الخصم</label><input id="mDisc" type="number" min="0" value="0"></div></div>' +
    '</div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="mSave">تسجيل الطلب</button></div></div>');
  const addRow = () => { const d = document.createElement("div"); d.className = "row"; d.style.gridTemplateColumns = "2fr 1fr 1fr 70px 90px auto";
    d.innerHTML = '<select data-m="id"><option value="">اختار موديل</option>' + opts + '</select><select data-m="color"></select><select data-m="size"></select><input data-m="qty" type="number" min="1" value="1"><input data-m="price" type="number" min="0" placeholder="السعر"><button class="icon" type="button">✕</button>';
    $("button", d).onclick = () => d.remove();
    $('[data-m="id"]', d).onchange = (e) => { const p = P.find((x) => x.id === e.target.value); if (!p) return; if (p.price != null) $('[data-m="price"]', d).value = p.price;
      $('[data-m="color"]', d).innerHTML = (p.colors.length ? p.colors : [""]).map((c) => "<option>" + esc(c) + "</option>").join("");
      $('[data-m="size"]', d).innerHTML = (p.freeSize ? ["فري سايز"] : p.type === "أطفالي" ? [""] : S.sizes || [""]).map((s) => "<option>" + esc(s) + "</option>").join(""); };
    $("#mItems").appendChild(d); };
  addRow(); $("#mAdd").onclick = addRow;
  $("#mSave").onclick = async () => {
    const items = $$("#mItems .row").map((r) => { const g = (k) => $('[data-m="' + k + '"]', r).value; return { id: g("id"), color: g("color"), size: g("size"), qty: g("qty"), price: g("price") }; }).filter((l) => l.id);
    if (!items.length) return toast("اختار موديل واحد على الأقل", true);
    if (!/^01[0125]\d{8}$/.test($("#mPhone").value.replace(/[\s-]/g, ""))) return toast("اكتب رقم موبايل صحيح", true);
    try { const r = await DP("order", { idem, channel: $("#mCh").value, items, shipping: $("#mShip").value, discount: $("#mDisc").value, customer: { name: $("#mName").value, phone: $("#mPhone").value, gov: $("#mGov").value, addr: $("#mAddr").value, pay: $("#mPay").value } });
      closeDlg(); toast("الطلب #" + r.order.id + " اتسجل ✓"); if (tab === "orders") VIEWS.orders(); refreshBell(); }
    catch (e) { toast(errMsg(e), true); }
  };
}
