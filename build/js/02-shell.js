/* ============================================================================
   Part 3 of 4: shell (tabs, header, language, routing) and the
   overview, series and compare screens.
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var THEMES = [
 { id: "completion", ar: "الإتمام", en: "Completion" },
 { id: "access", ar: "الالتحاق والمشاركة", en: "Access and participation" },
 { id: "learning", ar: "التعلم والقراءة والكتابة", en: "Learning and literacy" },
 { id: "teachers", ar: "المعلمون والفصول", en: "Teachers and classrooms" },
 { id: "finance", ar: "التمويل والسياسة", en: "Finance and policy" },
 { id: "equity", ar: "العدالة", en: "Equity" },
 { id: "infra", ar: "المدارس والبنية التحتية", en: "Schools and infrastructure" }
];
function themeName(id) {
  for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return t(THEMES[i].ar, THEMES[i].en);
  return "";
}
function indOptions(sel) {
  var h = "";
  THEMES.forEach(function (th) {
    var list = CODES.filter(function (c) { return IND[c].theme === th.id; });
    if (!list.length) return;
    h += '<optgroup label="' + esc(t(th.ar, th.en)) + '">';
    list.forEach(function (c) {
      h += '<option value="' + c + '"' + (c === sel ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>";
    });
    h += "</optgroup>";
  });
  return h;
}
var sel0 = {};
CTC.forEach(function (c) { sel0[c] = true; });
var state = {
  screen: "overview",
  ind: "CR.1",
  sel: sel0,
  sim: { ind: "CR.3", cty: "EGY", horizon: 2035, rate: null, target: null },
  anaQ: ""
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function appTitle() { return t(META.app_ar, META.app_en); }
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("تعليم مصر والعالم — معهد اليونسكو للإحصاء", "Egypt and the world: education — UIS");
  var ti = el("appTitle"); if (ti) ti.textContent = appTitle();
  var sub = el("appSub");
  if (sub) sub.textContent = t(
    "معهد اليونسكو للإحصاء · الهدف الرابع · إصدار " + META.release_date + " · لقطة " + META.retrieved_utc.slice(0, 10),
    "UNESCO Institute for Statistics · SDG 4 · " + META.release + " · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("uis.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("uis.deflang", DEFLANG);
  setLang(DEFLANG);
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: معهد اليونسكو للإحصاء (UIS)، مجموعة بيانات SDG 4، إصدار نوفمبر 2026، ترخيص CC BY-SA 3.0 IGO / 4.0. اللقطة: " + META.retrieved_utc.slice(0, 10) +
    ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: UNESCO Institute for Statistics (UIS), SDG 4 dataset, November 2026 release, licence CC BY-SA 3.0 IGO / 4.0. Snapshot: " + META.retrieved_utc.slice(0, 10) +
    ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}

/* ============================================================================
   Overview
   ========================================================================== */
var KPI = ["CR.1", "CR.3", "ROFST.1.CP", "ROFST.3.CP", "LR.AG15T24", "PTRHC.1", "GER.5T8", "READ.PRIMARY"];
function kpiCard(code) {
  var L = latest(code, "EGY");
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  var i = IND[code];
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + fmt(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, t("مصر", "Egypt") + flagMark(code, "EGY", L.y)) +
    indEx(code) +
    "</div>";
}
function overviewFacts() {
  var items = [];
  var L1 = latest("CR.1", "EGY"), r1 = rankAt("CR.1");
  var L3 = latest("CR.3", "EGY"), g3 = chg("CR.3", "EGY", 2000, 9999);
  var o1 = latest("ROFST.1.CP", "EGY"), o3 = latest("ROFST.3.CP", "EGY");
  var lit = latest("LR.AG15T24", "EGY");
  var ptr = latest("PTRHC.1", "EGY"), ptrRank = rankOf("PTRHC.1", "EGY", 9999, "asc");
  var rd = latest("READ.PRIMARY", "EGY");

  if (L1 && r1.length) {
    var best1 = r1[0];
    items.push(t(
      "معدل إتمام الابتدائي في مصر " + pct(L1.v, 1) + " سنة " + L1.y + "، مقابل أعلى دولة في المجموعة (" + cname(best1.cty) + ") " +
        pct(best1.v, 1) + " سنة " + best1.y + "، والفرق " + fmt(best1.v - L1.v, 1) + " نقطة مئوية.",
      "Egypt's primary completion rate is " + pct(L1.v, 1) + " in " + L1.y + ", against " + pct(best1.v, 1) + " in " + best1.y +
        " in " + cname(best1.cty) + ", the highest in the group: a gap of " + fmt(best1.v - L1.v, 1) + " percentage points."));
  }
  if (L3 && g3.ok) {
    items.push(t(
      "إتمام الثانوي العليا في مصر " + pct(L3.v, 1) + " سنة " + L3.y + "، " + (g3.d >= 0 ? "بزيادة " : "بانخفاض ") +
        fmt(Math.abs(g3.d), 1) + " نقطة عن سنة " + g3.y0 + " (" + pct(g3.a, 1) + ").",
      "Upper secondary completion in Egypt is " + pct(L3.v, 1) + " in " + L3.y + ", " + (g3.d >= 0 ? "up " : "down ") +
        fmt(Math.abs(g3.d), 1) + " points from " + g3.y0 + " (" + pct(g3.a, 1) + ")."));
  }
  if (o1 && o3) {
    items.push(t(
      "في سن الابتدائي " + pct(o1.v, 1) + " من الأطفال خارج المدرسة (" + o1.y + ")، لكن في سن الثانوي العليا النسبة " + pct(o3.v, 1) + " (" + o3.y + "): أكبر تسرب بيحصل بعد الإعدادي.",
      "At primary age " + pct(o1.v, 1) + " of children are out of school (" + o1.y + "), but at upper secondary age the rate is " + pct(o3.v, 1) + " (" + o3.y + "): the biggest drop-out comes after lower secondary."));
  }
  if (lit) {
    items.push(t(
      "معرفة القراءة والكتابة بين الشباب 15–24 سنة " + pct(lit.v, 1) + " سنة " + lit.y + "، يعني " + pct(100 - lit.v, 1) + " لسه مش قادرين يقرأوا ويكتبوا جملة بسيطة.",
      "Youth literacy (15–24) is " + pct(lit.v, 1) + " in " + lit.y + ", meaning " + pct(100 - lit.v, 1) + " still cannot read and write a simple sentence."));
  }
  if (ptr && ptrRank) {
    items.push(t(
      "نسبة التلاميذ إلى المعلمين في الابتدائي " + fmt(ptr.v, 1) + " تلميذ لكل معلم (" + ptr.y + ")، وهي المرتبة " + ptrRank.rank + " من " + rankAt("PTRHC.1").length + " دولة (المرتبة 1 = أقل حمل).",
      "The primary pupil-teacher ratio is " + fmt(ptr.v, 1) + " pupils per teacher (" + ptr.y + "), rank " + ptrRank.rank + " of " + rankAt("PTRHC.1").length + " countries (rank 1 = lightest load)."));
  }
  if (rd) {
    items.push(t(
      "في 2023 كان " + pct(rd.v, 1) + " من طلاب نهاية الابتدائي في مصر وصلوا الحد الأدنى من الكفاءة في القراءة، وهو رقم واحد في سنة واحدة — مش اتجاه.",
      "In 2023, " + pct(rd.v, 1) + " of Egyptian students at the end of primary reached the minimum reading proficiency: a single year, not a trend."));
  }
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("تعليم مصر في أرقام", "Egypt's education in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "آخر رقم نشره معهد اليونسكو للإحصاء لكل مؤشر، مع اسم المؤشر وسنته تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number the UNESCO Institute for Statistics published for each indicator, with the indicator name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var items = overviewFacts();
  if (items.length) {
    h += '<div class="card"><h3>' + t("جمل محسوبة من الأرقام فوق", "Sentences computed from the numbers above") + '</h3><ul class="plain">' +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، ومفيش مقارنة بين مؤشرين مختلفين.",
            "Each sentence is computed from the stored snapshot; none infers a cause, and none compares two different indicators.")) + "</div>";
  }

  /* three completion rates for Egypt */
  var y0 = 2000;
  var y1 = Math.max(IND["CR.1"].y1, IND["CR.2"].y1, IND["CR.3"].y1);
  var lvls = [["CR.1", t("الابتدائي", "Primary")], ["CR.2", t("الإعدادي", "Lower secondary")], ["CR.3", t("الثانوي العليا", "Upper secondary")]];
  var lines = lvls.map(function (p, k) {
    var pts = [];
    for (var y = y0; y <= IND[p[0]].y1; y++) pts.push([y, val(p[0], "EGY", y)]);
    return { label: p[1] + " · " + p[0], color: COLORS[k], pts: pts };
  });
  h += '<div class="card"><h3>' + t("ثلاث مراحل، ثلاث نسب إتمام — مصر", "Three stages, three completion rates — Egypt") + "</h3>" +
    legend(lines) +
    svgLine(lines, { y0: y0, y1: y1, dec: 1, aria: t("نسب الإتمام في مصر", "Completion rates in Egypt") }) +
    cap(t("مؤشرات <code>CR.1</code> و<code>CR.2</code> و<code>CR.3</code>، مصر، " + y0 + "–" + y1 + ". النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicators <code>CR.1</code>, <code>CR.2</code> and <code>CR.3</code>, Egypt, " + y0 + "–" + y1 + ". Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:overview-completion") + "</div>";

  /* coverage table */
  var rows = CODES.map(function (code) {
    var c = coverage(code, "EGY");
    return [esc(iname(code)) + '<div class="prov">' + nd(code) + " · " + esc(themeName(IND[code].theme)) + "</div>",
      c.y0 === null ? "—" : String(c.y0),
      c.y1 === null ? "—" : String(c.y1), String(c.n),
      c.missing.length ? '<span class="badge missing">' + c.missing.length + "</span>" : '<span class="badge">0</span>',
      { html: c.missing.length ? c.missing.join(", ") : t("لا يوجد", "none"), cls: "wrap ltr" }];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر — كل المؤشرات المخزّنة", "Data coverage for Egypt — every stored indicator") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
         t("سنوات ناقصة", "Missing years"), t("السنوات الناقصة", "The missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة وليس فيها رقم.",
          "Computed from the stored snapshot. “Missing years” are years between the first and last published year that carry no number.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}

/* ============================================================================
   Series
   ========================================================================== */
function seriesYears(code) { var i = IND[code]; return { y0: i.y0, y1: i.y1 }; }
function viewSeries() {
  var code = state.ind, i = IND[code], R = seriesYears(code);
  var startOpts = [R.y0].concat([2000, 2005, 2010, 2015, 2020].filter(function (y) { return y > R.y0 && y < R.y1; }));
  var from = state.from !== undefined && state.from >= R.y0 ? state.from : (R.y0 < 2000 && R.y1 > 2000 ? 2000 : R.y0);
  var sel = CTC.filter(function (c) { return state.sel[c]; });
  var lines = sel.map(function (c) {
    var pts = [];
    for (var y = from; y <= R.y1; y++) pts.push([y, val(code, c, y)]);
    return { label: cname(c), color: ctyColor(c), pts: pts };
  });
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مؤشراً ودولاً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick an indicator and countries, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel">' +
    indOptions(code) + "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label>' + t("الدول", "Countries") + '</label><div class="chips" id="ctyChips">' +
    CTC.map(function (c) { return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>"; }).join("") +
    "</div></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.src_name) + " · " + esc(iunit(code)) + " · " + esc(themeName(i.theme)) + "</span></div>" +
    indEx(code) +
    legend(lines) + svgLine(lines, { y0: from, y1: R.y1, dec: i.dec, aria: iname(code) }) +
    cap(t("مؤشر <code>" + code + "</code>، " + from + "–" + R.y1 + "، معهد اليونسكو للإحصاء. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicator <code>" + code + "</code>, " + from + "–" + R.y1 + ", UIS. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  var head = [t("السنة", "Year")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= R.y1; y++) {
    var r = [String(y)];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec) + flagMark(code, c, y), cls: "num" });
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" + tbl(head, rows) + ex("table:series");
  var missNotes = sel.map(function (c) {
    var cv = coverage(code, c);
    if (!cv.missing.length) return null;
    return "<li><b>" + esc(cname(c)) + "</b>: " + cv.missing.length + " " + t("سنة ناقصة بين " + cv.y0 + " و" + cv.y1 + " — ", "missing years between " + cv.y0 + " and " + cv.y1 + " — ") + cv.missing.join(", ") + "</li>";
  }).filter(Boolean);
  if (missNotes.length) h += note(t("سنوات بلا رقم منشور (لم تُملأ ولم تُقدَّر هنا):", "Years with no published number (not filled, not estimated here):") + '<ul class="plain">' + missNotes.join("") + "</ul>");
  h += note(t("علامات الجودة: <b>U</b> = تقدير من المعهد، <b>N</b> = تقدير وطني، <b>L</b> = قيمة منخفضة الموثوقية حسب المصدر. العلامة من المصدر نفسه، مش من البرنامج.",
             "Quality marks: <b>U</b> = UIS estimate, <b>N</b> = national estimate, <b>L</b> = low-reliability value per the publisher. The mark comes from the source, not from this app."));
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ============================================================================
   Compare
   ========================================================================== */
function viewCompare() {
  var code = state.ind, i = IND[code];
  var rows = rankAt(code, 9999);
  if (!rows.length) return "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" + note(t("لا توجد بيانات.", "No data."));
  var top = rows[0], bot = rows[rows.length - 1];
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في الدول العشر، كل دولة بآخر سنة عندها. سنة كل رقم مكتوبة جنبه.",
      "The same indicator for the ten countries, each at its own latest year. Every number carries its year.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار المؤشر", "Indicator choice") + '</div><div class="ctl-row"><div class="fld"><label for="indSelC">' +
    t("المؤشر", "Indicator") + '</label><select id="indSelC">' + indOptions(code) + "</select></div></div><div class=\"ctl-notes\">" +
    ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.src_name) + " · " + esc(iunit(code)) + "</span></div>" +
    indEx(code) +
    svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: i.dec, aria: iname(code) }) +
    cap(t("آخر سنة متاحة لكل دولة على حدة، مؤشر <code>" + code + "</code>. الأعمدة مش كلها من نفس السنة، والمحور الرأسي بيبدأ من صفر.",
          "Each country's own latest available year, indicator <code>" + code + "</code>. The bars are not all from the same year, and the axis starts at zero.")) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, i.dec) + flagMark(code, r.cty, r.y) + ' <span class="prov">' + esc(iunit(code)) + "</span>", String(r.y),
      String(coverage(code, r.cty).n), fmt(r.v - bot.v, i.dec), fmt(top.v - r.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة واحدة موحدة. المؤشرات اللي رقمها أعلى أفضل (زي الإتمام) والمؤشرات اللي رقمها أعلى أسوأ (زي خارج المدرسة) الاتنين معروضين بنفس الشكل، والاتجاه مكتوب في شرح المؤشر.",
          "Gaps are computed from the values shown in this table, not from one common year. Indicators where higher is better (completion) and where higher is worse (out of school) are shown the same way; the direction is stated in the indicator's explanation.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}
