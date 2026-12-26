const RST = { requested: ["مطلوب", "#fff1dc", "#a8650f"], approved: ["متوافق عليه", "#efe8fb", "#6a3fb5"], received: ["اتستلم واتفحص", "#e3f4f6", "#127481"], closed: ["مقفول", "#dff3e6", "#237a46"], rejected: ["مرفوض", "#fbe1de", "#b03a2e"] };
const rBadge = (s) => '<span class="st" style="--bg:' + RST[s][1] + ";--fg:" + RST[s][2] + '">' + RST[s][0] + "</span>";
VIEWS.returns = async function () {
  let list = []; try { list = (await D("returns")).returns; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "returns") return;
  $("#view").innerHTML = '<div class="page-head"><h1>المرتجعات والاستبدال</h1></div><p class="muted">الطلب الأصلي مابيتمسحش. القطعة بترجع للمخزون بعد ما تتفحص وتتعلّم "صالحة للبيع" بس، وكل حركة بتتسجل.</p>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>رقم</th><th>الطلب</th><th>العميلة</th><th>النوع</th><th>القطع</th><th>السبب</th><th class="num">المبلغ المردود</th><th>الحالة</th></tr></thead><tbody>' +
    (list.length ? list.map((r) => '<tr class="click" data-r="' + r.id + '"><td>' + r.id + '</td><td class="ltr">#' + r.order_id + "</td><td>" + esc((r.customer || {}).name || "") + "</td><td>" + ({ return: "مرتجع", exchange: "استبدال", failed_delivery: "فشل توصيل" }[r.type] || r.type) + "</td><td>" + (r.items || []).reduce((s, i) => s + (Number(i.qty) || 1), 0) + "</td><td>" + esc(r.reason || "—") + '</td><td class="num">' + money(r.refund_amount) + "</td><td>" + rBadge(r.status) + "</td></tr>").join("")
      : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">مفيش مرتجعات. المرتجع بيتعمل من صفحة الطلب أو لما تتغير حالته لـ "مرتجع" أو "طلب استبدال".</td></tr>') + "</tbody></table></div>";
  $(".tbl tbody").onclick = (e) => { const tr = e.target.closest("[data-r]"); if (tr) returnDlg(list.find((x) => x.id === tr.dataset.r)); };
};
function returnDlg(r) {
  const NEXT = { requested: ["approved", "rejected"], approved: ["received", "rejected"], received: ["closed"], closed: [], rejected: [] }[r.status];
  const ed = can("returns:edit");
  dialog('<div class="modal-head"><h2>مرتجع ' + r.id + " — طلب #" + r.order_id + " " + rBadge(r.status) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<div class="ord-items">' + (r.items || []).map((i) => '<div class="ord-item" style="grid-template-columns:1fr 120px"><div><b>' + esc(i.name) + '</b><div class="muted">' + [i.color, i.size, "عدد " + i.qty].filter(Boolean).map(esc).join(" · ") + "</div></div><div>" + money(i.price) + "</div></div>").join("") + "</div>" +
    '<div class="grid2"><div class="field"><label>الحالة</label><select id="rSt"><option value="' + r.status + '">' + RST[r.status][0] + " (الحالية)</option>" + NEXT.map((s) => '<option value="' + s + '">← ' + RST[s][0] + "</option>").join("") + '</select></div><div class="field"><label>السبب</label><input id="rReason" value="' + esc(r.reason || "") + '"></div>' +
    '<div class="field"><label>حالة القطعة</label><select id="rCond">' + [["", "—"], ["good", "سليمة وصالحة للبيع"], ["damaged", "تالفة"], ["used", "مستعملة"]].map(([v, l]) => '<option value="' + v + '"' + (r.condition === v ? " selected" : "") + ">" + l + "</option>").join("") + '</select></div><div class="field"><label>طريقة رد المبلغ</label><input id="rMethod" value="' + esc(r.refund_method || "") + '" placeholder="كاش / إنستاباي / فودافون كاش / استبدال"></div>' +
    '<div class="field"><label>المبلغ المردود</label><input id="rAmt" type="number" min="0" value="' + (r.refund_amount || 0) + '"></div><div class="field"><label>فرق السعر (استبدال)</label><input id="rDiff" type="number" value="' + (r.price_diff || 0) + '"></div>' +
    '<div class="field"><label>تكلفة شحن المرتجع</label><input id="rShip" type="number" min="0" value="' + (r.shipping_cost || 0) + '"></div><div class="field"><label>ملاحظات</label><input id="rNote" value="' + esc(r.note || "") + '"></div></div>' +
    '<label class="checks"><input type="checkbox" id="rRestock"' + (r.restock ? " checked" : "") + (r.stock_done ? " disabled" : "") + "> رجّع القطع للمخزون لما تتستلم (لو سليمة)" + (r.stock_done ? " — اتنفذ" : "") + "</label>" +
    '<ul class="timeline">' + (r.history || []).map((h) => "<li>" + (RST[h.status] || [h.status])[0] + ' <span class="muted">' + dt(h.at) + " · " + esc(h.by) + "</span></li>").join("") + "</ul>" +
    '</div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إغلاق</button>' + (ed ? '<button class="btn btn-dark" id="rOk">حفظ</button>' : "") + "</div></div>", true);
  if ($("#rOk")) $("#rOk").onclick = async () => {
    try { await DP("return", { id: r.id, status: $("#rSt").value, reason: $("#rReason").value, condition: $("#rCond").value, refundMethod: $("#rMethod").value, refundAmount: $("#rAmt").value, priceDiff: $("#rDiff").value, shippingCost: $("#rShip").value, note: $("#rNote").value, restock: $("#rRestock").checked }); closeDlg(); toast("اتحفظ ✓"); VIEWS.returns(); }
    catch (e) { toast(errMsg(e), true); }
  };
}
VIEWS.collections = async function () {
  let d; try { d = await D("collections"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "collections") return;
  const t = d.totals, ed = can("collections:edit"), sel = new Set();
  const kpi = (l, v, c) => '<div class="kpi" style="--c:' + c + '"><span>' + l + "</span><b>" + money(v) + "</b></div>";
  $("#view").innerHTML = '<div class="page-head"><h1>تحصيلات الدفع عند الاستلام</h1><div class="acts"><button class="btn btn-light" id="cExp">تصدير Excel</button></div></div>' +
    '<div class="kpis">' + kpi("مطلوب تحصيله (مع الشحن)", t.toCollect, "#a8650f") + kpi("اتحصّل من العملاء", t.collected, "#127481") + kpi("شركة الشحن ورّدته", t.remitted, "#237a46") + kpi("مصاريف الشحن والمرتجعات", t.fees, "#b03a2e") + kpi("صافي لسه مستحق للمتجر", t.due - t.fees, "#093d66") + "</div>" +
    (ed ? '<div class="sel-bar" id="cBar" hidden><b id="cN"></b> طلب: <button class="btn btn-dark" id="cRemit">علّمها اتورّدت (التحصيل − المصاريف)</button></div>' : "") +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th><input type="checkbox" id="cAll"></th><th>الطلب</th><th>الحالة</th><th>شركة الشحن</th><th class="num">مطلوب</th><th class="num">اتحصّل</th><th class="num">مصاريف</th><th class="num">اتورّد</th><th class="num">مستحق</th><th></th></tr></thead><tbody>' +
    (d.orders.length ? d.orders.map((o) => '<tr><td><input type="checkbox" data-c="' + o.id + '"></td><td class="ltr"><a href="#" data-order="' + o.id + '">#' + o.id + "</a></td><td>" + stBadge(o.status) + "</td><td>" + esc(o.company || "—") + '</td><td class="num">' + money(o.cod) + '</td><td class="num">' + money(o.collected) + '</td><td class="num">' + money(o.courierFee + o.returnFee) + '</td><td class="num">' + money(o.remitted) + '</td><td class="num"><b>' + money(o.collected - o.courierFee - o.returnFee - o.remitted) + "</b></td><td>" + (ed ? '<button class="icon" data-ce="' + o.id + '">✎</button>' : "") + "</td></tr>").join("")
      : '<tr><td colspan="10" class="muted" style="text-align:center;padding:30px">مفيش تحصيلات لسه. الطلبات بالدفع عند الاستلام بتظهر هنا أول ما تتشحن.</td></tr>') + "</tbody></table></div>";
  const upd = () => { if ($("#cBar")) { $("#cBar").hidden = !sel.size; $("#cN").textContent = sel.size; } };
  $("#view").onclick = async (e) => {
    const cb = e.target.closest("[data-c]"); if (cb) { cb.checked ? sel.add(cb.dataset.c) : sel.delete(cb.dataset.c); upd(); return; }
    const oa = e.target.closest("[data-order]"); if (oa) { e.preventDefault(); openOrder(oa.dataset.order); return; }
    const ce = e.target.closest("[data-ce]"); if (ce) { const o = d.orders.find((x) => x.id === ce.dataset.ce);
      dialog('<div class="modal-head"><h2>تحصيل طلب #' + o.id + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="grid2"><div class="field"><label>اتحصّل من العميلة</label><input id="kc" type="number" value="' + o.collected + '"></div><div class="field"><label>شركة الشحن ورّدت</label><input id="kr" type="number" value="' + o.remitted + '"></div><div class="field"><label>مصاريف الشحن</label><input id="kf" type="number" value="' + o.courierFee + '"></div><div class="field"><label>مصاريف المرتجع</label><input id="kx" type="number" value="' + o.returnFee + '"></div></div></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="kOk">حفظ</button></div></div>');
      $("#kOk").onclick = async () => { try { await DP("collection", { ids: [o.id], collected: $("#kc").value, remitted: $("#kr").value, courierFee: $("#kf").value, returnFee: $("#kx").value }); closeDlg(); VIEWS.collections(); } catch (er) { toast(errMsg(er), true); } }; }
  };
  $("#cAll").onchange = (e) => { $$("[data-c]").forEach((c) => { c.checked = e.target.checked; e.target.checked ? sel.add(c.dataset.c) : sel.delete(c.dataset.c); }); upd(); };
  if ($("#cRemit")) $("#cRemit").onclick = async () => { if (!confirm("تعليم " + sel.size + " طلب إنهم اتورّدوا؟")) return; try { await DP("collection", { ids: [...sel], markRemitted: true }); toast("اتسجل ✓"); VIEWS.collections(); } catch (e) { toast(errMsg(e), true); } };
  $("#cExp").onclick = () => csvDownload("sham-collections", [["الطلب", "الحالة", "شركة الشحن", "رقم الشحنة", "مطلوب", "اتحصّل", "مصاريف شحن", "مصاريف مرتجع", "اتورّد", "مستحق"]].concat(d.orders.map((o) => [o.id, STATUS[o.status].l, o.company || "", o.tracking || "", o.cod, o.collected, o.courierFee, o.returnFee, o.remitted, o.collected - o.courierFee - o.returnFee - o.remitted])));
};
