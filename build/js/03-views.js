/* ============================================================================
   Part 4 of 4a: simulation (arithmetic projections, labelled as such)
   and the sources-and-method screen.
   ========================================================================== */
var SIM_INDS = ["CR.1", "CR.2", "CR.3", "ROFST.1.CP", "ROFST.2.CP", "ROFST.3.CP", "ROFST.MOD.3",
                "NER.02.CP", "NERA.AGM1.CP", "GER.5T8", "AIR.1.GLAST", "LR.AG15T24", "LR.AG15T24.F", "LR.AG15T99",
                "PTRHC.1", "PTRHC.2T3", "TRTP.1", "QUTPIS6.1", "XGDP.FSGOV", "XGOVEXP.IMF",
                "YEARS.FC.FREE.1T3", "YEARS.FC.COMP.1T3", "SCHBSP.1.WCOMPUT", "SCHBSP.1.WINTERN",
                "SCHBSP.2T3.WCOMPUT", "CR.1.Q1", "CR.1.Q5", "CR.3.Q1", "CR.3.Q5"].filter(function (c) { return !!IND[c]; });
function isAdditive(code) { return code.indexOf("YEARS.") === 0; }
function histRate(code, cty) {
  var c = chg(code, cty, 2000, 9999);
  if (!c.ok) return null;
  if (isAdditive(code)) return { mode: "add", r: c.d / c.n, c: c };
  return { mode: "mul", r: c.cagr, c: c };
}
function project(code, cty, horizon, rate) {
  var L = latest(code, cty);
  if (!L) return null;
  var base = L.v, t0 = L.y, out = [];
  for (var y = t0; y <= horizon; y++) {
    var v;
    if (isAdditive(code)) v = base + rate * (y - t0);
    else v = base * Math.pow(1 + rate, y - t0);
    if (v < 0) v = 0;
    out.push([y, Math.round(v * 1000) / 1000]);
  }
  return { base: base, t0: t0, pts: out };
}
function rateLabel(code) { return isAdditive(code) ? t("سنة لكل سنة", "years per year") : t("% في السنة", "% per year"); }
function viewSimulate() {
  var code = state.sim.ind, cty = state.sim.cty, horizon = state.sim.horizon;
  var i = IND[code], L = latest(code, cty);
  var hr = histRate(code, cty);
  if (hr && state.sim.rate === null) state.sim.rate = hr.r;
  var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
  var rShown = isAdditive(code) ? rate : rate * 100;
  var pr = project(code, cty, horizon, rate);
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("مش تنبؤ. ده حساب: آخر رقم مقاس، ومعدل تغيير تختاره أنت، والنتيجة معادلة ظاهرة — مش رقم منشور من معهد اليونسكو للإحصاء.",
      "Not a forecast. It is arithmetic: the latest measured value, a rate of change you choose, and the result is a visible formula — not a number the Institute published.") + "</p>" + ex("screen:simulate");
  if (!L) return h + note(t("لا توجد بيانات لهذا المؤشر في هذه الدولة.", "No data for this indicator in this country."));

  var hzOpts = [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > L.y; });
  if (!hzOpts.length) hzOpts = [L.y + 5];
  if (hzOpts.indexOf(horizon) < 0) horizon = hzOpts[0];
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    SIM_INDS.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simCty">' + t("الدولة", "Country") + '</label><select id="simCty">' +
    CTC.map(function (c) { return '<option value="' + c + '"' + (c === cty ? " selected" : "") + ">" + esc(cname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("المعدل السنوي", "Annual rate") + " (" + rateLabel(code) + ')</label><input id="simRate" type="number" step="0.01" value="' + rShown.toFixed(2) + '" style="width:120px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    hzOpts.map(function (y) { return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    (hr ? '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المعدل التاريخي (" + (isAdditive(code) ? hr.r : hr.r * 100).toFixed(2) + ")", "Use the historical rate (" + (isAdditive(code) ? hr.r : hr.r * 100).toFixed(2) + ")") + "</button></div>" : "") +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.src_name) + " · " + esc(iunit(code)) + " · " +
    esc(t("أساس الإسقاط: ", "projection base: ")) + nd(String(L.y)) + flagMark(code, cty, L.y) + "</span></div>" +
    indEx(code);

  var hist = [];
  var y0 = Math.max(IND[code].y0, L.y - 40);
  for (var y = y0; y <= L.y; y++) hist.push([y, val(code, cty, y)]);
  var proj = pr.pts.filter(function (p) { return p[0] >= L.y; });
  var lines = [
    { label: t("مقاس", "Measured") + " · " + cname(cty), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection") + " · " + cname(cty), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: y0, y1: horizon, dec: i.dec, aria: t("إسقاط", "Projection") }) +
    cap(t("الخط المتصل بيانات منشورة؛ المتقطع حساب من المعدل اللي في الخانة. سنة الأساس " + L.y + " هي آخر رقم مقاس.",
          "The solid line is published data; the dashed line is arithmetic from the rate in the box. The base year " + L.y + " is the last measured value.")) +
    ex("chart:sim") + "</div>";

  var end = pr.pts[pr.pts.length - 1];
  var formulaTxt = isAdditive(code)
    ? "value(t) = value(" + L.y + ") + g × (t − " + L.y + ")\nvalue(" + L.y + ") = " + fmt(L.v, i.dec) + "   g = " + rate.toFixed(3) + " years per year\nvalue(" + horizon + ") = " + fmt(end[1], i.dec)
    : "value(t) = value(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nvalue(" + L.y + ") = " + fmt(L.v, i.dec) + "   r = " + rShown.toFixed(2) + "% per year\nvalue(" + horizon + ") = " + fmt(end[1], i.dec);
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" +
    formula(formulaTxt) +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(L.v, i.dec) + " " + esc(iunit(code)) + " · " + esc(t("مؤشر ", "indicator ") + code) + " · " + L.y + "</span></li>" +
    '<li><span class="k">' + t("المعدل المستخدم", "Rate used") + '</span><span class="val">' + rShown.toFixed(2) + " " + esc(rateLabel(code)) + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - L.y) + " " + t("سنة", "years") + ")</span></li>" +
    '<li><span class="k">' + t("القيمة عند الأفق", "Value at the horizon") + '</span><span class="val">' + fmt(end[1], i.dec) + " " + esc(iunit(code)) + "</span></li>" +
    '<li><span class="k">' + t("الفرق عن الأساس", "Change from the base") + '</span><span class="val">' + sgn(end[1] - L.v, i.dec) + "</span></li>" +
    "</ul>" +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، ومفيش أوبئة أو حروب أو أزمات اقتصادية، ومفيش تغيير في تعريف المؤشر أو طريقة تقديره، ومفيش سقف عند 100% إلا لو المؤشر بطبيعته نسبة. أي واحد من دول يتغير، الرقم يتغير. ده مش إسقاط من المعهد ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant for the whole period; there are no epidemics, wars or economic shocks; the indicator's definition and estimation method do not change; and there is no cap at 100% unless the indicator is by nature a share. If any of those change, the number changes. This is not an Institute projection and not a statistical forecast."), "proj") +
    ex("method:formula") + "</div>";

  var trows = pr.pts.filter(function (p) { return (p[0] - L.y) % 5 === 0 || p[0] === L.y; }).map(function (p) {
    var measured = val(code, cty, p[0]);
    return [String(p[0]), measured === null ? { html: "—", cls: "miss" } : { html: fmt(measured, i.dec), cls: "num" },
      p[0] === L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], i.dec), cls: "num" },
      p[0] === L.y ? "—" : sgn(p[1] - L.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("القيم سنة بخمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], trows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط. عمود «إسقاط» حساب البرنامج، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The “measured” column holds published numbers only. The “projection” column is the app's arithmetic, and shows a dash at the base year because that year is not a projection.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاط CSV", "Download projection CSV") + "</button></div></div>";

  var target = state.sim.target;
  if (target === null || target === undefined) {
    var lowerBetter = /^ROFST|^PTRHC/.test(code);
    target = isAdditive(code) ? Math.round((L.v + (horizon - L.y) * 0.5) * 10) / 10 : Math.round(L.v * (lowerBetter ? 0.9 : 1.1) * 10) / 10;
  }
  var need = isAdditive(code)
    ? (target - L.v) / (horizon - L.y)
    : (L.v > 0 && target > 0 ? Math.pow(target / L.v, 1 / (horizon - L.y)) - 1 : null);
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("الهدف سنة " + horizon, "Target in " + horizon) + " (" + esc(iunit(code)) + ')</label><input id="simTarget" type="number" step="0.1" value="' + target + '" style="width:130px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر لهذا المؤشر.", "The target must be above zero for this indicator.")) :
      figs([[t("الهدف", "Target"), fmt(target, i.dec), iunit(code), horizon + ""],
            [t("المعدل المطلوب", "Required rate"), (isAdditive(code) ? need : need * 100).toFixed(2), rateLabel(code), t("محسوب", "computed")],
            [t("المعدل الحالي في الخانة", "Rate in the box"), rShown.toFixed(2), rateLabel(code), t("اختيارك", "your choice")]]) +
      concl(t("لو الهدف " + fmt(target, i.dec) + " " + iunit(code) + " سنة " + horizon + "، فالمعدل المطلوب " + (isAdditive(code) ? need : need * 100).toFixed(2) + " " + rateLabel(code) +
        "، مقابل " + rShown.toFixed(2) + " في الخانة. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن أو مستدام — ده حساب رياضي فقط.",
        "If the target is " + fmt(target, i.dec) + " " + iunit(code) + " in " + horizon + ", the required rate is " + (isAdditive(code) ? need : need * 100).toFixed(2) + " " + rateLabel(code) +
        ", against " + rShown.toFixed(2) + " in the box. The number comes from the same formula run backwards; it does not mean that rate is achievable or sustainable — it is arithmetic only.")));
  return h;
}

/* ============================================================================
   Sources and method
   ========================================================================== */
function viewSources() {
  var vals = 0;
  CODES.forEach(function (c) { CTC.forEach(function (k) { vals += years(c, k).length; }); });
  var exc = META.excluded || [];
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(pub()) + " — " + esc(t(META.dataset_ar, META.dataset_en)) + "</span></li>" +
    '<li><span class="k">' + t("الإصدار", "Release") + '</span><span class="val">' + esc(META.release) + " · " + esc(t("بيانات مستخرجة في ", "data extracted ") + META.data_extracted) + "</span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("ملف التنزيل الرسمي المستخدم", "Official download file used") + '</span><span class="val"><a href="' + esc(META.bulk_url) + '" target="_blank" rel="noopener">' + esc(META.bulk_url) + "</a><br>" + esc(META.bulk_file) + "</span></li>" +
    '<li><span class="k">' + t("الواجهة البرمجية (للتحقق)", "API (for verification)") + '</span><span class="val">' + esc(META.api) + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + CODES.length + " " + t("مؤشراً · ", "indicators · ") + CTC.length + " " + t("دولة · ", "countries · ") + vals + " " + t("قيمة", "values") + "</span></li>" +
    "</ul>" + ex("method:source") + "</div>";

  h += '<div class="card"><h3>' + t("الترخيص كما يعلنه المصدر", "The licence as the publisher states it") + "</h3>" +
    "<p>" + t("ملف README داخل أرشيف التنزيل الرسمي يقول: «هذه المجموعة مرخّصة بموجب Creative Commons Attribution-ShareAlike 3.0 IGO». صفحة شروط الاستخدام في متصفح بيانات المعهد تقول: «عمل المعهد مرخّص بموجب Creative Commons Attribution-ShareAlike 4.0 International». البرنامج بينقل النصين كما هما ولا يختار واحداً بدل الآخر.",
      "The README inside the official bulk archive states that the dataset is licensed under Creative Commons Attribution-ShareAlike 3.0 IGO. The Institute's Data Browser terms page states that the Institute's work is licensed under Creative Commons Attribution-ShareAlike 4.0 International. The app reports both statements as they are and does not pick one for the publisher.") + "</p>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الاستخدام التجاري", "Commercial use") + '</span><span class="val">' + t("مسموح في الترخيصين (BY-SA)، بشرط نسبة العمل والمشاركة بالمثل — مفيش شرط موافقة إضافية في الترخيص نفسه.",
      "Permitted under both licences (BY-SA), with attribution and share-alike. The licence itself requires no extra permission.") + "</span></li>" +
    '<li><span class="k">' + t("الاستشهاد المطلوب", "Required citation") + '</span><span class="val">Source: UNESCO Institute for Statistics (UIS), ' + esc(META.bulk_url) + ", " + esc(t("تاريخ الاستخراج", "date of extraction")) + " " + esc(META.retrieved_utc.slice(0, 10)) + "</span></li>" +
    '<li><span class="k">' + t("ممنوع", "Not allowed") + '</span><span class="val">' + t("الادعاء بأن اليونسكو أو المعهد وافق على البرنامج أو رعاه؛ واستخدام اسم أو شعار اليونسكو من غير إذن.",
      "Implying that UNESCO or the Institute approved or endorsed this app; and using the UNESCO name or logo without permission.") + "</span></li>" +
    "</ul>" +
    note(t("الترخيص BY-SA بيسمح بالاستخدام التجاري، لكنه بيفرض المشاركة بالمثل: أي جدول أو رسم مشتق من البيانات دي وبتنشره لازم يكون بنفس الترخيص مع ذكر المصدر. اللينك الرسمي للترخيصين في صفحة الترخيص على creativecommons.org.",
           "BY-SA allows commercial use but requires share-alike: any table or chart derived from this data that you publish must carry the same licence with attribution. The official licence links are on creativecommons.org.")) +
    ex("method:licence") + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("البرنامج مبني على ملف التنزيل الرسمي الكامل لمجموعة SDG 4 (مش على طلبات واجهة برمجية واحدة واحدة)، لأن الملف هو اللي المعهد بينشره كمرجع. الملف نزل مرة واحدة، والصفوف الخاصة بالمؤشرات والدول العشرة اتخدت منه كما هي، وبعدها اتخزن الرقم في الملف ده. مفيش أي طلب شبكة وقت التشغيل.",
      "The app is built from the Institute's full official SDG 4 download (not from one API call per series), because the bulk file is what the Institute publishes as the reference. The file was downloaded once; the rows for these indicators and the ten countries were taken from it as they are, and the values were then stored inside this file. There is no network request at run time.") + "</p>" +
    formula("GET " + META.bulk_url + "\n  → " + META.bulk_file + "  (INDICATOR_ID, COUNTRY_ID, YEAR, VALUE, MAGNITUDE, QUALIFIER)\n\n" + t("للتحقق فقط: ", "verification only: ") + "GET " + META.api + "/data/indicators?indicators={code}&geoUnit={ISO3}") +
    cap(t("سطر التنزيل هو المسار الفعلي المستخدم. سطر الواجهة البرمجية اتستخدم للتحقق المستقل من عينة من الأرقام، مش لبناء اللقطة.",
          "The download line is the path actually used. The API line was used for the independent check of a sample of figures, not to build the snapshot.")) +
    note(t("علامات الجودة: <b>U</b> = تقدير من المعهد (UIS_EST)، <b>N</b> = تقدير وطني (NAT_EST)، <b>L</b> = قيمة منخفضة الموثوقية (LOWREL). دي حقول MAGNITUDE وQUALIFIER في ملف المصدر، منقولة كما هي.",
           "Quality marks: <b>U</b> = UIS estimate (UIS_EST), <b>N</b> = national estimate (NAT_EST), <b>L</b> = low-reliability value (LOWREL). These are the MAGNITUDE and QUALIFIER fields of the source file, carried as they are.")) + "</div>";

  var list = CODES.map(function (c) {
    var i = IND[c], cv = coverage(c, "EGY");
    return '<div class="ind-row"><div><b>' + esc(i.en) + '</b><div class="prov">' + nd(c) + " · " + esc(i.unit_en) +
      '</div><div class="prov">' + esc(i.ar) + "</div></div>" +
      '<div class="prov">' + t("السنوات", "Years") + ": " + i.y0 + "–" + i.y1 + "<br>" +
      t("قيم لمصر", "Egypt values") + ": " + cv.n + "<br>" +
      t("دول فيها بيانات", "Countries with data") + ": " + i.n_countries + "</div>" +
      '<div class="prov">' + t("المجموعة", "Theme") + ": " + esc(themeName(i.theme)) +
      (i.note_ar || i.note_en ? "<br>" + esc(t(i.note_ar, i.note_en)) : "") + "</div></div>";
  }).join("");
  h += '<div class="card"><h3>' + t("المؤشرات المستخدمة كما يسميها المعهد", "The indicators, as the Institute names them") + "</h3>" +
    '<div class="ind-list">' + list + "</div>" +
    cap(t("الأسماء الرسمية منقولة كما هي من المعهد، والأسماء العربية ترجمة هذا البرنامج. كل كود هنا سلسلة كاملة: التفصيلات (بنات/بنين، أفقر/أغنى خُمس، ريف/حضر، مؤشر التكافؤ) أكواد منفصلة، فمفيش خلط بين فئة ومجموعها.",
          "Official names are copied from the Institute as they are; the Arabic names are this app's translation. Every code here is a complete series: the breakdowns (girls/boys, poorest/richest quintile, rural/urban, parity index) are separate codes, so a sub-group is never mixed with its total.")) + "</div>";

  if (exc.length) {
    var erows = exc.map(function (e) {
      return [esc(iname(e.code)) + '<div class="prov">' + nd(e.code) + "</div>", esc(cname(e.country)), String(e.year),
        String(e.value), esc(e.magnitude), { html: esc(t(e.reason_ar, e.reason_en)), cls: "wrap" }];
    });
    h += '<div class="card"><h3>' + t("نقط استُبعدت — ومكتوبة بالاسم", "Points excluded — and named") + "</h3>" +
      tbl([t("المؤشر", "Indicator"), t("الدولة", "Country"), t("السنة", "Year"), t("القيمة المنشورة", "Published value"),
           t("حقل MAGNITUDE", "MAGNITUDE"), t("السبب", "Reason")], erows) +
      cap(t("إجمالي " + exc.length + " نقطة. كلها منشورة كصفر مع MAGNITUDE=NIL، والصفر الحقيقي مش ممكن في المؤشرات دي. البرنامج بيسيبها فراغ بدل ما يرسم صفر غلط، وبيعرضها هنا عشان القرار يكون ظاهر ومش مخفي.",
            exc.length + " points in total. All are published as zero with MAGNITUDE=NIL, and a true zero is not possible for these indicators. The app leaves them as gaps rather than drawing a false zero, and lists them here so the decision is visible rather than hidden.")) +
      ex("method:excluded") + "</div>";
  }

  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقديرات مش عدّ:</b> كثير من أرقام المعهد تقديرات من مسوح ونماذج، مش عدّ سنوي كامل لكل طالب. المؤشرات اللي المعهد بيعلّمها بـ U أو N مكتوب عليها العلامة دي في كل جدول.",
               "<b>Estimates, not counts:</b> many Institute values are estimates from surveys and models, not a complete annual count of every student. Series the Institute marks U or N carry that mark in every table.") + "</li>" +
    "<li>" + t("<b>مصر وتمويل التعليم:</b> آخر سنة نشرها المعهد لمصر في مؤشر الإنفاق الحكومي على التعليم كنسبة من الناتج هي <b>2008</b>، وكنسبة من إجمالي الإنفاق الحكومي كذلك 2008. يعني مفيش رقم حديث لتمويل التعليم في اللقطة دي، ومفيش بديل اتحط من مصدر تاني.",
               "<b>Egypt and education finance:</b> the last year the Institute published for Egypt on government education spending as a share of GDP is <b>2008</b>, and the same for the share of total government spending. There is no recent finance figure in this snapshot, and none was substituted from another source.") + "</li>" +
    "<li>" + t("<b>سنوات مختلفة:</b> آخر سنة متاحة مش واحدة لكل مؤشر (2023 لكفاءة القراءة، 2024 لإتمام الابتدائي، 2008 لتمويل مصر). أي مقارنة بتذكر سنة كل رقم.",
               "<b>Different years:</b> the latest available year differs by indicator (2023 for reading proficiency, 2024 for primary completion, 2008 for Egypt's finance). Every comparison names each number's year.") + "</li>" +
    "<li>" + t("<b>السعودية شبه غايبة في الإتمام:</b> السعودية عندها سنة واحدة فقط (2025) في مؤشرات الإتمام، فالغياب في الجداول معناه «مفيش رقم منشور»، ومش معناه صفر ولا تراجع.",
               "<b>Saudi Arabia is almost absent on completion:</b> it has a single year (2025) on the completion indicators, so absence in the tables means no published number, not zero and not a decline.") + "</li>" +
    "<li>" + t("<b>كفاءة التعلم سنة واحدة:</b> مؤشرات الحد الأدنى من الكفاءة عند مصر سنة واحدة (2023)، فمينفعش منها اتجاه ولا مقارنة زمنية.",
               "<b>Learning proficiency is one year:</b> Egypt has a single year (2023) on the minimum-proficiency indicators, so no trend or time comparison can be drawn from them.") + "</li>" +
    "<li>" + t("<b>انقطاعات في السلاسل:</b> بعض السلاسل فيها قفزات كبيرة من سنة لسنة (تغيير تعريف أو تغطية في الإبلاغ)، وواحدة منها في فلسطين 2024. البرنامج بيعرض الرقم كما هو وبيحذر في التحليل بدل ما يعدّله.",
               "<b>Series breaks:</b> some series jump sharply between years (a change of definition or reporting coverage), including Palestine in 2024. The app shows the number as published and warns in the analysis rather than adjusting it.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل إن واحد سبب التاني.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Two numbers moving together is not evidence of cause.") + "</li>" +
    "<li>" + t("<b>مستوى الدولة:</b> الأرقام على مستوى البلد، ومفيش تفصيل لمحافظة أو مدرسة، ومش تنفع لتقييم حالة طالب أو مدرسة بعينها.",
               "<b>Country level:</b> the figures are national; there is no governorate or school breakdown, and they cannot be used to assess a particular student or school.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("اللي البيانات دي مش بتقوله", "What this data does not say") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("جودة المدرسة نفسها، ولا مستوى المدرّس، ولا محتوى المنهج — مفيش مؤشرات ليها هنا.", "The quality of a school, the level of a teacher, or the content of a curriculum: no indicator here covers them.") + "</li>" +
    "<li>" + t("سبب التسرب: تكلفة، مسافة، شغل أطفال، جواز مبكر، جودة — كلها مش في البيانات دي.", "Why children drop out: cost, distance, child labour, early marriage, quality. None of it is in this data.") + "</li>" +
    "<li>" + t("التمويل الحديث لمصر (آخر رقم 2008)، ولا نصيب الفرد من الإنفاق التعليمي.", "Recent finance for Egypt (last figure 2008), and spending per student.") + "</li>" +
    "<li>" + t("التعليم الفني والمهني كمسار منفصل، ولا نتائج سوق العمل، ولا رواتب المعلمين.", "Technical and vocational education as a separate track, labour-market outcomes, and teacher salaries.") + "</li>" +
    "</ul></div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تتأكد منه في دقيقة: نزّل ملف SDG الرسمي، دوّر على كود المؤشر والدولة والسنة، وقارن. أو استخدم الواجهة البرمجية بنفس الكود والدولة. جدول التغطية في صفحة النظرة العامة بيقول أي سنين موجودة.",
      "Any number here can be checked in a minute: download the official SDG file, look up the indicator code, country and year, and compare. Or use the API with the same code and country. The coverage table on the overview screen says which years exist.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل البيانات CSV", "Download all data as CSV") + "</button></div></div>";
  return h;
}
