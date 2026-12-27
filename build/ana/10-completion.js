/* ============================================================================
   Section 1 — الإتمام والالتحاق / Completion and participation
   ========================================================================== */
sec("completion", "الإتمام والالتحاق", "Completion and participation");

ana({
 t: ["إتمام الابتدائي في مصر: آخر رقم، ومن إمتى", "Egypt's primary completion: the latest value, and since when"],
 s: ["آخر رقم منشور لمصر في معدل إتمام الابتدائي، والفرق عن أول سنة متاحة بعد 2000.", "Egypt's latest published primary completion rate, and the change since the first available year after 2000."],
 inds: ["CR.1"],
 run: function () {
  var L = latest("CR.1", "EGY"), g = chg("CR.1", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var h = figs([
    [t("آخر قيمة", "Latest value"), fmt(L.v, 1), t("% من الفئة العمرية", "% of the age group"), t("سنة ", "year ") + L.y],
    [t("أول قيمة بعد 2000", "First value after 2000"), g.ok ? fmt(g.a, 1) : "—", "%", g.ok ? t("سنة ", "year ") + g.y0 : "—"],
    [t("التغير", "Change"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.n + t(" سنة", " years") : "—"]
  ]);
  return {
   html: h,
   f: "completion(t) = graduates of primary in year t / population at the official graduation age in year t × 100",
   as: t("المؤشر بيقيس من أكمل المرحلة، مش من دخلها. الرقم تقدير من مسوح وسجلات وطنية، وممكن يتأثر بتغير تعريف «الإتمام» بين سنة وسنة.",
         "The indicator counts those who finished the stage, not those who entered it. The value is estimated from surveys and national records, and can move with a change in how “completion” is defined."),
   cn: t("معدل إتمام الابتدائي في مصر " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة مئوية عن سنة " + g.y0 + "." : ".") +
        " الرقم قريب من السقف، فمعناه إن مشكلة الابتدائي مش في الإتمام نفسه، لكن في اللي بيحصل بعده.",
        "Egypt's primary completion rate is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " percentage points from " + g.y0 + "." : ".") +
        " The value sits close to the ceiling, which says the primary problem is not completion itself but what happens after it.")
  };
 }
});

ana({
 t: ["إتمام الإعدادي: آخر رقم والاتجاه", "Lower secondary completion: latest value and direction"],
 s: ["نفس المنهج على المرحلة الإعدادية (الثانوي الأدنى).", "The same method for lower secondary."],
 inds: ["CR.2"],
 run: function () {
  var L = latest("CR.2", "EGY"), g = chg("CR.2", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("أول قيمة بعد 2000", "First value after 2000"), g.ok ? fmt(g.a, 1) : "—", "%", g.ok ? t("سنة ", "year ") + g.y0 : "—"],
     [t("التغير", "Change"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.n + t(" سنة", " years") : "—"]
   ]),
   f: "completion(t) = graduates of lower secondary in year t / population at the official graduation age × 100",
   as: t("نفس افتراض الابتدائي: تقدير من مسوح وسجلات، ومش عدّ لكل طالب.",
         "Same assumption as primary: an estimate from surveys and records, not a count of every student."),
   cn: t("إتمام الإعدادي في مصر " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، و" + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة منذ " + g.y0 : "") +
        ". الفرق عن الابتدائي هو أول مكان حقيقي للتسرب في المنظومة.",
        "Lower secondary completion in Egypt is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " points since " + g.y0 : "") +
        ". The gap to primary is the first real drop-out point in the system.")
  };
 }
});

ana({
 t: ["إتمام الثانوي العليا: آخر رقم والاتجاه", "Upper secondary completion: latest value and direction"],
 s: ["المرحلة اللي بتحكم دخول الجامعة وسوق العمل.", "The stage that governs entry to university and to the labour market."],
 inds: ["CR.3"],
 run: function () {
  var L = latest("CR.3", "EGY"), g = chg("CR.3", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gm = chg("CR.MOD.3", "EGY", 2000, 9999);
  return {
   html: figs([
     [t("آخر قيمة مرصودة", "Latest observed value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("التغير المرصود", "Observed change"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"],
     [t("السلسلة النموذجية", "Modelled series"), gm.ok ? fmt(gm.b, 1) : "—", "%", gm.ok ? t("سنة ", "year ") + gm.y1 : "—"]
   ]),
   f: "completion(t) = graduates of upper secondary in year t / population at the official graduation age × 100",
   as: t("السلسلة المرصودة (CR.3) مبنية على مسوح؛ السلسلة النموذجية (CR.MOD.3) بيحسبها المعهد بنموذج. الاتنين مش نفس الرقم، والبرنامج بيعرض الاتنين منفصلين.",
         "The observed series (CR.3) rests on surveys; the modelled series (CR.MOD.3) is computed by the Institute with a model. They are not the same number, and the app shows them separately."),
   cn: t("إتمام الثانوي العليا في مصر " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة عن " + g.y0 : "") +
        ". ده أقل مستوى في السلم: يعني أغلب اللي بيسيبوا التعليم بيسيبوه هنا.",
        "Upper secondary completion in Egypt is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " points from " + g.y0 : "") +
        ". It is the lowest step of the ladder: most of those who leave education leave here.")
  };
 }
});

ana({
 t: ["سلم الإتمام: كام واحد بيضيع بين كل درجة والتانية", "The completion ladder: how many are lost between each step"],
 s: ["الفرق بين نسب الإتمام الثلاث في أحدث سنة مشتركة، محسوباً بالنقطة المئوية وبالنسبة من اللي أكملوا الدرجة اللي قبلها.", "The gap between the three completion rates in the latest common year, in percentage points and as a share of those who completed the step below."],
 inds: ["CR.1", "CR.2", "CR.3"],
 run: function () {
  var y = null;
  for (var yy = 2024; yy >= 2000 && y === null; yy--) {
    if (val("CR.1", "EGY", yy) !== null && val("CR.2", "EGY", yy) !== null && val("CR.3", "EGY", yy) !== null) y = yy;
  }
  if (y === null) return { html: note(t("مفيش سنة فيها الثلاث قيم معاً.", "No year holds all three values.")) };
  var a = val("CR.1", "EGY", y), b = val("CR.2", "EGY", y), c = val("CR.3", "EGY", y);
  var l1 = a - b, l2 = b - c;
  var s1 = safeDiv(l1, a) * 100, s2 = safeDiv(l2, b) * 100;
  return {
   html: figs([
     [t("ابتدائي → إعدادي", "Primary → lower secondary"), pp(l1), t("من الفئة", "of the cohort"), t("فقد " + fmt(s1, 1) + "% من المكمّلين", "lost " + fmt(s1, 1) + "% of completers")],
     [t("إعدادي → ثانوي", "Lower → upper secondary"), pp(l2), t("من الفئة", "of the cohort"), t("فقد " + fmt(s2, 1) + "% من المكمّلين", "lost " + fmt(s2, 1) + "% of completers")],
     [t("من الابتدائي للثانوي", "Primary to upper secondary"), pp(a - c), t("من الفئة", "of the cohort"), t("السنة " + y, "year " + y)]
   ]),
   f: "lost(step) = completion(step below) − completion(step above)\nshare lost = lost / completion(step below) × 100",
   as: t("الحساب بيستخدم نفس السنة للمراحل الثلاث عشان المقارنة تكون عادلة؛ ونسب الإتمام مش نفس مجموعة الطلاب لأن كل مرحلة بتتقاس على فئتها العمرية.",
         "The calculation uses the same year for all three stages so the comparison is fair; the rates are not the same pupils, because each stage is measured on its own age group."),
   cn: t("بين الابتدائي والإعدادي بتضيع " + pp(l1) + "، وبين الإعدادي والثانوي " + pp(l2) + ". أكبر فجوة في السلم هي " +
        (l1 > l2 ? t("الأولى (بعد الابتدائي)", "the first (after primary)") : t("التانية (بعد الإعدادي)", "the second (after lower secondary)")) +
        "، وده مكان أولوية السياسة لو الهدف رفع إتمام الثانوي.",
        "Between primary and lower secondary " + pp(l1) + " are lost, and between lower and upper secondary " + pp(l2) + ". The bigger gap is " +
        (l1 > l2 ? "the first (after primary)" : "the second (after lower secondary)") +
        ", which is where policy would act first if the goal is to raise upper-secondary completion.")
  };
 }
});

ana({
 t: ["ترتيب مصر في المراحل الثلاث", "Egypt's rank on the three stages"],
 s: ["المرتبة بين الدول العشر المتاحة، كل دولة بآخر سنة عندها.", "The rank among the ten available countries, each at its own latest year."],
 inds: ["CR.1", "CR.2", "CR.3"],
 run: function () {
  var rows = [["CR.1", t("الابتدائي", "Primary")], ["CR.2", t("الإعدادي", "Lower secondary")], ["CR.3", t("الثانوي العليا", "Upper secondary")]].map(function (p) {
    var r = rankOf(p[0], "EGY");
    if (!r) return [p[1], "—", "—", "—"];
    return [p[1], fmt(r.v, 1) + "%", t("سنة ", "year ") + r.y, r.rank + " / " + rankAt(p[0]).length];
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("قيمة مصر", "Egypt"), t("السنة", "Year"), t("المرتبة", "Rank")], rows),
   as: t("الترتيب بين الدول العشر المتاحة فقط، ومش ترتيب عالمي. الدول اللي ماعندهاش رقم في المؤشر مش داخلة في المقام.",
         "The rank is among the ten available countries only, not a world rank. Countries without a value are not in the denominator."),
   cn: t("ترتيب مصر مش واحد في المراحل الثلاث، والفرق بين المراتب بيقول في أنهي مرحلة مصر متأخرة أكتر عن جيرانها.",
        "Egypt's rank differs across the three stages, and the spread shows which stage Egypt lags on most against its peers.")
  };
 }
});

ana({
 t: ["مين كسب أكتر في إتمام الثانوي منذ 2010", "Who gained most in upper-secondary completion since 2010"],
 s: ["التغير بالنقطة المئوية لكل دولة من أول سنة متاحة بعد 2010 لآخر سنة.", "The point change for each country from its first available year after 2010 to its latest year."],
 inds: ["CR.3"],
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
    var g = chg("CR.3", c, 2010, 9999);
    if (g.ok && g.n >= 2) rows.push({ c: c, g: g });
  });
  if (!rows.length) return { html: note(t("مفيش دول عندها سنتين على الأقل بعد 2010.", "No country has at least two years after 2010.")) };
  rows.sort(function (a, b) { return b.g.d - a.g.d; });
  var eg = null;
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; });
  return {
   html: tbl([t("الدولة", "Country"), t("من", "From"), t("إلى", "To"), t("التغير", "Change")],
     rows.map(function (r) {
       return ["<b>" + esc(cname(r.c)) + "</b>", fmt(r.g.a, 1) + "% (" + r.g.y0 + ")", fmt(r.g.b, 1) + "% (" + r.g.y1 + ")", sgn(r.g.d, 1)];
     })),
   f: "change = completion(last year) − completion(first year ≥ 2010)",
   as: t("السنوات مختلفة من دولة لدولة، فالمقارنة على «معدل التغير في الفترة المتاحة»، ومش على سنة موحدة.",
         "Years differ by country, so the comparison is on the change over each country's available span, not on one common year."),
   cn: (eg ? t("مصر كسبت " + fmt(eg.g.d, 1) + " نقطة في " + eg.g.n + " سنة (" + eg.g.y0 + "→" + eg.g.y1 + ")، وهي المرتبة " + (rows.indexOf(eg) + 1) + " من " + rows.length + " في سرعة التحسن.",
              "Egypt gained " + fmt(eg.g.d, 1) + " points over " + eg.g.n + " years (" + eg.g.y0 + "→" + eg.g.y1 + "), rank " + (rows.indexOf(eg) + 1) + " of " + rows.length + " on speed of improvement.")
        : t("مفيش رقمين لمصر في الفترة دي.", "Egypt has no two values in this period.")) +
        " " + t("أسرع دولة هي " + cname(rows[0].c) + " بـ" + fmt(rows[0].g.d, 1) + " نقطة.",
                "The fastest is " + cname(rows[0].c) + " with " + fmt(rows[0].g.d, 1) + " points.")
  };
 }
});

ana({
 t: ["مصر مقابل وسيط النظراء في المراحل الثلاث", "Egypt against the peer median on the three stages"],
 s: ["مقارنة بوسيط التسع دول التانية (مش بالمتوسط، عشان الأرقام الشاذة ماتسحبش الوسيط).", "A comparison with the median of the other nine countries (not the mean, so outliers do not drag it)."],
 inds: ["CR.1", "CR.2", "CR.3"],
 run: function () {
  var rows = [["CR.1", t("الابتدائي", "Primary")], ["CR.2", t("الإعدادي", "Lower secondary")], ["CR.3", t("الثانوي العليا", "Upper secondary")]].map(function (p) {
    var L = latest(p[0], "EGY"), m = peerMedian(p[0]);
    if (!L || m === null) return [p[1], "—", "—", "—"];
    return [p[1], fmt(L.v, 1) + "%", fmt(m, 1) + "%", sgn(L.v - m, 1)];
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("مصر", "Egypt"), t("وسيط النظراء", "Peer median"), t("الفرق", "Difference")], rows),
   f: "median = middle value of the nine peer countries' latest values\ndifference = Egypt − median",
   as: t("الوسيط بيتحسب من آخر سنة لكل دولة نظراء، والسنوات مختلفة. لو عدد الدول زوجي، الوسيط هو متوسط القيمتين الوسطانيين.",
         "The median uses each peer's latest year, and those years differ. With an even number of peers the median is the mean of the two middle values."),
   cn: t("الفرق عن الوسيط بيقول موقع مصر بسرعة: فوق الوسيط ولا تحته، وبكام نقطة. لو الفرق صغير، فمعناه إن مصر في نص المجموعة مش في المقدمة.",
        "The gap to the median gives Egypt's position quickly: above or below, and by how many points. A small gap means Egypt sits mid-group rather than at the front.")
  };
 }
});

ana({
 t: ["المرصود مقابل النموذجي: هل السلسلتين بيتفقوا؟", "Observed versus modelled: do the two series agree?"],
 s: ["CR.1 (مرصود من مسوح) مقابل CR.MOD.1 (نموذج) في نفس السنة — فحص جودة بيانات مش مؤشر أداء.", "CR.1 (survey-based) against CR.MOD.1 (model) in the same year: a data-quality check, not a performance measure."],
 inds: ["CR.1", "CR.MOD.1"],
 run: function () {
  var rows = [], diffs = [];
  years("CR.1", "EGY").forEach(function (y) {
    var a = val("CR.1", "EGY", y), b = val("CR.MOD.1", "EGY", y);
    if (a !== null && b !== null) { rows.push([String(y), fmt(a, 1), fmt(b, 1), sgn(b - a, 1)]); diffs.push(Math.abs(b - a)); }
  });
  if (!rows.length) return { html: note(t("مفيش سنة فيها القيمتين.", "No year holds both values.")) };
  rows = rows.slice(-10);
  var mx = Math.max.apply(null, diffs), av = diffs.reduce(function (x, y2) { return x + y2; }, 0) / diffs.length;
  return {
   html: figs([
     [t("أكبر فرق", "Largest difference"), fmt(mx, 1), t("نقطة مئوية", "percentage points"), t("بين السلسلتين", "between the two series")],
     [t("متوسط الفرق المطلق", "Mean absolute difference"), fmt(av, 1), t("نقطة مئوية", "percentage points"), t("على " + diffs.length + " سنة", "over " + diffs.length + " years")]
   ]) + tbl([t("السنة", "Year"), t("CR.1 مرصود", "CR.1 observed"), t("CR.MOD.1 نموذجي", "CR.MOD.1 modelled"), t("الفرق", "Difference")], rows),
   f: "difference(y) = modelled(y) − observed(y)",
   as: t("الاتنين مش بديلين لبعض: المرصود بيقيس اللي اتقاس فعلاً، والنموذجي بيملا السنين اللي مافيهاش مسح. الفرق الكبير معناه إن النموذج بيعيد بناء واقع مختلف عن المسح.",
         "They are not substitutes: the observed series measures what was measured, and the modelled series fills years without a survey. A large difference means the model reconstructs a different reality from the survey."),
   cn: t("أكبر فرق بين السلسلتين " + fmt(mx, 1) + " نقطة، والمتوسط " + fmt(av, 1) + ". لو الفرق كبير، ماينفعش تستخدم السلسلة النموذجية كأنها بديل للسلسلة المرصودة في تحليل حساس.",
        "The largest gap between the two series is " + fmt(mx, 1) + " points, the mean is " + fmt(av, 1) + ". Where the gap is large, the modelled series cannot stand in for the observed one in a sensitive analysis.")
  };
 }
});

ana({
 t: ["خارج المدرسة في سن الابتدائي: آخر رقم والاتجاه", "Out of school at primary age: latest value and direction"],
 s: ["نسبة الأطفال في سن الابتدائي غير المسجلين في أي مرحلة.", "The share of primary-age children not enrolled in any level."],
 inds: ["ROFST.1.CP"],
 run: function () {
  var L = latest("ROFST.1.CP", "EGY"), g = chg("ROFST.1.CP", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 2), "%", t("سنة ", "year ") + L.y],
     [t("أول قيمة بعد 2000", "First value after 2000"), g.ok ? fmt(g.a, 2) : "—", "%", g.ok ? t("سنة ", "year ") + g.y0 : "—"],
     [t("التغير", "Change"), g.ok ? sgn(g.d, 2) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.n + t(" سنة", " years") : "—"]
   ]),
   f: "outOfSchool(t) = children of primary age not enrolled / children of primary age × 100",
   as: t("النسبة بتتقاس على الفئة العمرية الرسمية للابتدائي، واللي بيدخل مرحلة أعلى بيتحسب ملتحق، حتى لو ساب الابتدائي.",
         "The rate uses the official primary age band, and a child enrolled at a higher level counts as enrolled even if they left primary."),
   cn: t("نسبة الأطفال خارج المدرسة في سن الابتدائي " + fmt(L.v, 2) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 2) + " نقطة عن " + g.y0 : "") +
        ". الرقم صغير نسبياً، وده معناه إن مشكلة الوصول في الابتدائي مش هي المشكلة الأساسية دلوقتي.",
        "The primary-age out-of-school rate is " + fmt(L.v, 2) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 2) + " points from " + g.y0 : "") +
        ". The figure is relatively small, which says access at primary level is no longer the main problem.")
  };
 }
});

ana({
 t: ["خارج المدرسة في سن الإعدادي", "Out of school at lower secondary age"],
 s: ["نفس المنهج على سن المرحلة الإعدادية.", "The same method for the lower secondary age band."],
 inds: ["ROFST.2.CP"],
 run: function () {
  var L = latest("ROFST.2.CP", "EGY"), g = chg("ROFST.2.CP", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var p1 = latest("ROFST.1.CP", "EGY");
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 2), "%", t("سنة ", "year ") + L.y],
     [t("التغير", "Change"), g.ok ? sgn(g.d, 2) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"],
     [t("الفرق عن سن الابتدائي", "Gap to primary age"), p1 ? sgn(L.v - p1.v, 2) : "—", t("نقطة مئوية", "percentage points"), t("نفس الفترة", "same period")]
   ]),
   f: "outOfSchool(t) = adolescents of lower secondary age not enrolled / that age group × 100",
   as: t("نفس افتراض الابتدائي: الفئة العمرية الرسمية، والمسجل في أي مرحلة أعلى بيتحسب ملتحق.",
         "Same assumption as primary: the official age band, and enrolment at any higher level counts as enrolled."),
   cn: t("نسبة المراهقين خارج المدرسة في سن الإعدادي " + fmt(L.v, 2) + "% سنة " + L.y +
        (p1 ? "، أعلى من سن الابتدائي بـ" + fmt(L.v - p1.v, 2) + " نقطة" : "") + ". التسرب بيزيد مع العمر، وده متوقع في أي منظومة.",
        "The lower-secondary-age out-of-school rate is " + fmt(L.v, 2) + "% in " + L.y +
        (p1 ? ", " + fmt(L.v - p1.v, 2) + " points above the primary age" : "") + ". Drop-out rises with age, as it does in any system.")
  };
 }
});

ana({
 t: ["خارج المدرسة في سن الثانوي: أكبر تسرب في المنظومة", "Out of school at upper secondary age: the biggest leak"],
 s: ["نسبة الشباب في سن الثانوي العليا اللي مش في أي تعليم، ومقارنتها بالمرحلتين الأقل.", "The share of upper-secondary-age youth not in any education, compared with the two younger bands."],
 inds: ["ROFST.3.CP", "ROFST.1.CP", "ROFST.2.CP"],
 run: function () {
  var a = latest("ROFST.1.CP", "EGY"), b = latest("ROFST.2.CP", "EGY"), c = latest("ROFST.3.CP", "EGY");
  if (!c) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rows = [[t("سن الابتدائي", "Primary age"), a ? fmt(a.v, 2) + "%" : "—", a ? String(a.y) : "—"],
              [t("سن الإعدادي", "Lower secondary age"), b ? fmt(b.v, 2) + "%" : "—", b ? String(b.y) : "—"],
              [t("سن الثانوي العليا", "Upper secondary age"), fmt(c.v, 2) + "%", String(c.y)]];
  return {
   html: tbl([t("الفئة", "Band"), t("خارج المدرسة", "Out of school"), t("السنة", "Year")], rows) +
     figs([[t("نسبة سن الثانوي خارج المدرسة", "Upper-secondary-age share out of school"), fmt(c.v, 1), "%", t("سنة ", "year ") + c.y]]),
   f: "outOfSchool(t) = youth of upper secondary age not enrolled / that age group × 100",
   as: t("الرقم بيقيس الالتحاق مش الإتمام: شاب مسجل في الثانوي ومش بيروح بانتظام لسه محسوب ملتحق.",
         "The figure measures enrolment, not completion: a youth enrolled in secondary but rarely attending still counts as enrolled."),
   cn: t("الفارق كبير: " + (a ? fmt(a.v, 1) + "% في سن الابتدائي" : "") + (b ? "، " + fmt(b.v, 1) + "% في سن الإعدادي" : "") + "، و" + fmt(c.v, 1) + "% في سن الثانوي. يعني المشكلة مش في دخول المدرسة، لكن في الاستمرار لها.",
        "The gap is wide: " + (a ? fmt(a.v, 1) + "% at primary age" : "") + (b ? ", " + fmt(b.v, 1) + "% at lower secondary age" : "") + ", and " + fmt(c.v, 1) + "% at upper secondary age. The problem is not entering school but staying in it.")
  };
 }
});

ana({
 t: ["خارج المدرسة: المرصود مقابل النموذجي", "Out of school: observed versus modelled"],
 s: ["ROFST.1.CP (مسوح) مقابل ROFST.MOD.1 (نموذج) لنفس السن.", "ROFST.1.CP (surveys) against ROFST.MOD.1 (model) for the same age band."],
 inds: ["ROFST.1.CP", "ROFST.MOD.1"],
 run: function () {
  var rows = [], diffs = [];
  years("ROFST.1.CP", "EGY").forEach(function (y) {
    var a = val("ROFST.1.CP", "EGY", y), b = val("ROFST.MOD.1", "EGY", y);
    if (a !== null && b !== null) { rows.push([String(y), fmt(a, 2), fmt(b, 2), sgn(b - a, 2)]); diffs.push(Math.abs(b - a)); }
  });
  if (!rows.length) return { html: note(t("مفيش سنة فيها القيمتين.", "No year holds both values.")) };
  var mx = Math.max.apply(null, diffs);
  return {
   html: tbl([t("السنة", "Year"), t("مرصود", "Observed"), t("نموذجي", "Modelled"), t("الفرق", "Difference")], rows.slice(-8)) +
     figs([[t("أكبر فرق", "Largest difference"), fmt(mx, 2), t("نقطة مئوية", "percentage points"), t("على " + diffs.length + " سنة", "over " + diffs.length + " years")]]),
   f: "difference(y) = modelled(y) − observed(y)",
   as: t("السلسلة النموذجية بتحاول تعويض نقص المسوح، فمش شرط تتطابق مع المرصود في نفس السنة.",
         "The modelled series compensates for missing surveys, so it need not match the observed series in the same year."),
   cn: t("الفرق بين السلسلتين يصل لـ" + fmt(mx, 2) + " نقطة مئوية. أي استنتاج عن «كام طفل بره المدرسة» بيتغير حسب السلسلة اللي تختارها، فلازم تسمي السلسلة.",
        "The two series differ by up to " + fmt(mx, 2) + " percentage points. Any statement about how many children are out of school depends on which series you use, so the series must be named.")
  };
 }
});

ana({
 t: ["ترتيب مصر في خارج المدرسة — سن الثانوي", "Egypt's rank on the upper-secondary out-of-school rate"],
 s: ["المرتبة بين الدول العشر، والمرتبة 1 = أقل نسبة خارج المدرسة (الأفضل).", "The rank among the ten countries, where 1 = lowest out-of-school rate (best)."],
 inds: ["ROFST.3.CP"],
 run: function () {
  var rows = rankAt("ROFST.3.CP", 9999, "asc");
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  return {
   html: countryTable("ROFST.3.CP"),
   as: t("الترتيب محسوب على آخر سنة لكل دولة، ومش سنة موحدة.", "The rank uses each country's latest year, not one common year."),
   cn: eg ? t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بنسبة " + fmt(eg.v, 1) + "% سنة " + eg.y + ". أقل دولة هي " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + "%.",
              "Egypt ranks " + eg.rank + " of " + rows.length + " with " + fmt(eg.v, 1) + "% in " + eg.y + ". The lowest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + "%.")
        : t("مفيش رقم لمصر.", "No value for Egypt.")
  };
 }
});

ana({
 t: ["التعليم قبل الابتدائي: صافي الالتحاق", "Pre-primary: net enrolment"],
 s: ["نسبة الأطفال في سن التعليم قبل الابتدائي المسجلين فيه، والاتجاه.", "The share of pre-primary-age children enrolled, and its direction."],
 inds: ["NER.02.CP"],
 run: function () {
  var L = latest("NER.02.CP", "EGY"), g = chg("NER.02.CP", "EGY", 2000, 9999), m = peerMedian("NER.02.CP");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("التغير بعد 2000", "Change after 2000"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"],
     [t("وسيط النظراء", "Peer median"), fmt(m, 1), "%", t("آخر سنة لكل دولة", "each country's latest year")]
   ]),
   f: "netEnrolment(t) = children of official pre-primary age enrolled in pre-primary / that age group × 100",
   as: t("الرقم بيقيس التسجيل الرسمي، مش الحضور ولا جودة البرنامج. في بعض البلدان التعليم قبل الابتدائي مش إلزامي، فالطلب عليه بيختلف.",
         "The figure measures formal enrolment, not attendance or programme quality. Pre-primary is not compulsory everywhere, so demand differs."),
   cn: t("صافي الالتحاق قبل الابتدائي " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة عن " + g.y0 : "") +
        ". ده أقل من وسيط النظراء (" + fmt(m, 1) + "%)، ومعناه إن الأطفال بيدخلوا المنظومة متأخرين، وده بيسيب أثر على الإتمام بعد كده.",
        "Pre-primary net enrolment is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " points from " + g.y0 : "") +
        ". That is below the peer median (" + fmt(m, 1) + "%), meaning children enter the system late, which leaves a mark on completion later.")
  };
 }
});

ana({
 t: ["التعليم العالي: إجمالي الالتحاق", "Tertiary education: gross enrolment"],
 s: ["نسبة المسجلين في التعليم العالي من السكان في سن التعليم العالي — ممكن تعدّي 100%.", "Tertiary enrolment as a share of the tertiary-age population; it can exceed 100%."],
 inds: ["GER.5T8"],
 run: function () {
  var L = latest("GER.5T8", "EGY"), g = chg("GER.5T8", "EGY", 2000, 9999), r = rankOf("GER.5T8", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("التغير بعد 2000", "Change after 2000"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"],
     [t("المرتبة", "Rank"), r ? String(r.rank) + " / " + rankAt("GER.5T8").length : "—", "", t("بين الدول العشر", "among the ten")]
   ]),
   f: "grossEnrolment(t) = students enrolled in tertiary / population of tertiary age × 100",
   as: t("المؤشر إجمالي مش صافي: بيعدّ أي مسجل حتى لو أكبر من السن الرسمية، فبيطلع أكبر من نسبة الفئة العمرية اللي فعلاً بتدرس.",
         "This is a gross ratio: anyone enrolled counts, even outside the official age band, so it overstates the share of the age group actually studying."),
   cn: t("الالتحاق بالتعليم العالي " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة عن " + g.y0 : "") +
        ". النمو هنا مؤشر على توسع الجامعات، لكنه مرتبط بإتمام الثانوي: اللي بيسيب الثانوي مش بيوصل هنا أصلاً.",
        "Tertiary enrolment is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " points from " + g.y0 : "") +
        ". Growth here tracks university expansion, but it is bound to upper-secondary completion: those who leave secondary never arrive.")
  };
 }
});

ana({
 t: ["الوصول للصف الأخير مقابل الإتمام", "Reaching the last grade versus completing"],
 s: ["معدل الوصول للصف الأخير من الابتدائي (AIR.1.GLAST) مقابل معدل الإتمام (CR.1) — مؤشرين لنفس الظاهرة بمنهجين مختلفين.", "The gross intake ratio to the last primary grade (AIR.1.GLAST) against the completion rate (CR.1): two measures of the same thing from different methods."],
 inds: ["AIR.1.GLAST", "CR.1"],
 run: function () {
  var a = latest("AIR.1.GLAST", "EGY"), c = latest("CR.1", "EGY");
  if (!a || !c) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var g1 = chg("AIR.1.GLAST", "EGY", 2000, 9999);
  return {
   html: figs([
     [t("الوصول للصف الأخير", "Last-grade intake"), fmt(a.v, 1), "%", t("سنة ", "year ") + a.y],
     [t("إتمام الابتدائي", "Primary completion"), fmt(c.v, 1), "%", t("سنة ", "year ") + c.y],
     [t("الفرق", "Difference"), sgn(a.v - c.v, 1), t("نقطة مئوية", "percentage points"), t("بين المؤشرين", "between the two")]
   ]),
   f: "AIR(t) = pupils in the last primary grade / population at the age of entering it × 100\nCR(t) = graduates / population at graduation age × 100",
   as: t("مؤشر الوصول بيعدّ تلاميذ في الصف الأخير، وممكن يعدّي 100% لو فيه رسوب أو تكرار أو تلاميذ أكبر من السن. مؤشر الإتمام بيعدّ اللي خلّص فعلاً. الفرق بينهم مش خطأ، لكنه اختلاف منهج.",
         "The intake ratio counts pupils in the last grade and can exceed 100% with repetition or over-age pupils. The completion rate counts those who finished. Their difference is a difference of method, not an error."),
   cn: t("المؤشرين مش متطابقين (" + fmt(a.v, 1) + "% مقابل " + fmt(c.v, 1) + "%)، والفرق بيعكس تكرار الصفوف والسن الزائد في الفصول، وده نفسه إهدار في المنظومة.",
        "The two measures do not match (" + fmt(a.v, 1) + "% against " + fmt(c.v, 1) + "%), and the gap reflects repetition and over-age pupils in classrooms, which is itself waste in the system.")
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — four analyses on the top of the ladder and on the step
   before it. Each one computes its own figures, substitutes them into its
   formula, states its assumption and closes on what the numbers say.
   ------------------------------------------------------------------------- */
ana({
 t: ["إتمام الابتدائي: الهضبة من 2021 لـ2024", "Primary completion: the plateau from 2021 to 2024"],
 s: ["الفرق بين قمة 2021 وآخر رقم، والباقي لحد 100%، والسنة اللي الباقي بيتقفل بيها لو المعدل الأخير استمر.",
     "The gap between the 2021 peak and the latest value, what is left to 100%, and the year that remainder closes at the recent pace."],
 inds: ["CR.1"],
 run: function () {
  var L = latest("CR.1", "EGY"), pk = latest("CR.1", "EGY", 2021), g = chg("CR.1", "EGY", 2015, 9999);
  if (!L || !pk || !g.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var drop = L.v - pk.v, rest = 100 - L.v, oneIn = safeDiv(100, rest), per = g.d / g.n, yrs = safeDiv(rest, per);
  return {
   html: figs([
     [t("قمة 2021", "2021 peak"), fmt(pk.v, 1), "%", t("سنة ", "year ") + pk.y],
     [t("آخر رقم", "Latest"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("من القمة لآخر رقم", "Peak to latest"), sgn(drop, 1), t("نقطة مئوية", "percentage points"), (L.y - pk.y) + t(" سنة", " years")],
     [t("الباقي لحد 100%", "Left to 100%"), fmt(rest, 1), t("نقطة مئوية", "percentage points"), t("طفل من كل ", "one child in ") + fmt(oneIn, 0)]
   ]),
   f: "rest = 100 − CR.1(" + L.y + ") = 100 − " + fmt(L.v, 2) + " = " + fmt(rest, 2) + " pp\none child in 100 / " + fmt(rest, 2) + " = " + fmt(oneIn, 1) +
      "\npace 2015→" + L.y + " = " + fmt(g.d, 2) + " / " + g.n + " = " + fmt(per, 2) + " pp a year\nyears to 100% = " + fmt(rest, 2) + " / " + fmt(per, 2) + " = " + fmt(yrs, 1),
   as: t("القمة والمعدل محسوبين من نفس السلسلة المرصودة، من غير أي ملء لفراغ. حركة أقل من نقطة مئوية بين سنتين ممكن تكون جزء من هامش تقدير المسح، مش تحسّن أو تراجع حقيقي.",
         "The peak and the pace come from the same observed series with no gap filling. A move of less than one percentage point between two years can be part of a survey estimate's margin, not real improvement or decline."),
   cn: t("إتمام الابتدائي في مصر وقف عند السقف: " + fmt(pk.v, 1) + "% سنة " + pk.y + " و" + fmt(L.v, 1) + "% سنة " + L.y + "، أي أقل " + fmt(Math.abs(drop), 1) + " نقطة من القمة. الباقي " + fmt(rest, 1) + " نقطة، يعني طفل واحد من كل " + fmt(oneIn, 0) + " في الفئة العمرية لسه مش بيكمل. بالمعدل اللي اتحرك بيه من 2015 (" + fmt(per, 2) + " نقطة في السنة) الباقي ده بيتقفل في " + fmt(yrs, 1) + " سنة، يعني حوالي " + Math.round(L.y + yrs) + ".",
        "Egypt's primary completion has reached the ceiling: " + fmt(pk.v, 1) + "% in " + pk.y + " and " + fmt(L.v, 1) + "% in " + L.y + ", " + fmt(Math.abs(drop), 1) + " points below the peak. The " + fmt(rest, 1) + " points left mean about one child in " + fmt(oneIn, 0) + " of the age group still does not finish. At the 2015–" + L.y + " pace of " + fmt(per, 2) + " points a year that remainder closes in " + fmt(yrs, 1) + " years, around " + Math.round(L.y + yrs) + ".")
  };
 }
});

ana({
 t: ["آخر صف ابتدائي مقابل إتمام الابتدائي: فين بيحصل الفقد", "Last primary grade against primary completion: where the loss happens"],
 s: ["الفرق بين نسبة من وصلوا آخر صف ونسبة من أكملوا المرحلة، سنة 2000 وآخر سنة — الفرق ده هو اللي بتخسره السنة الأخيرة نفسها.",
     "The gap between those who reach the last grade and those who complete the stage, in 2000 and in the latest year: that gap is what the final year itself loses."],
 inds: ["AIR.1.GLAST", "CR.1"],
 run: function () {
  var a = latest("AIR.1.GLAST", "EGY"), c = latest("CR.1", "EGY");
  var a0 = earliest("AIR.1.GLAST", "EGY", 2000), c0 = earliest("CR.1", "EGY", 2000);
  if (!a || !c || !a0 || !c0) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var now = a.v - c.v, then = a0.v - c0.v, closed = then - now;
  return {
   html: figs([
     [t("وصلوا آخر صف " + a.y, "Reached last grade " + a.y), fmt(a.v, 1), "%", nd("AIR.1.GLAST")],
     [t("أكملوا المرحلة " + c.y, "Completed the stage " + c.y), fmt(c.v, 1), "%", nd("CR.1")],
     [t("فقد السنة الأخيرة الآن", "Loss in the final year now"), pp(now), "", t("الفرق بين المؤشرين", "the gap between the two")],
     [t("فقد السنة الأخيرة سنة 2000", "Loss in the final year in 2000"), pp(then), "", t("اتقفل منه ", "closed by ") + pp(closed)]
   ]),
   f: "loss(t) = AIR.1.GLAST(t) − CR.1(t)\nloss(" + a.y + ") = " + fmt(a.v, 2) + " − " + fmt(c.v, 2) + " = " + fmt(now, 2) + " pp\nloss(" + a0.y + ") = " + fmt(a0.v, 2) + " − " + fmt(c0.v, 2) + " = " + fmt(then, 2) + " pp",
   as: t("مؤشر الوصول للصف الأخير إجمالي: بيعدّ كل اللي دخلوا الصف الأخير على عدد الفئة العمرية، فممكن يعدّي 100% لو فيه رسوب أو دخول متأخر. الفرق بينه وبين الإتمام تقريبي، وبيتقري بالاتجاه مش بالرقم المطلق.",
         "The intake ratio to the last grade is gross: it counts everyone entering the last grade against the age group, so it can pass 100% where there is repetition or late entry. The gap to completion is approximate, and should be read as a direction rather than an exact figure."),
   cn: t("سنة " + a.y + " الفرق بين اللي وصلوا آخر صف واللي أكملوا " + pp(now) + " بس، مقابل " + pp(then) + " سنة " + a0.y + ". يعني السنة الأخيرة نفسها بقت بتفقد أقل بكتير، والفقد اتنقل لمراحل أبكر جوه الابتدائي — تعديل الصف الأخير لوحده بقى مش بيجيب نتيجة.",
        "In " + a.y + " the gap between reaching the last grade and completing the stage is only " + pp(now) + ", against " + pp(then) + " in " + a0.y + ". The final year itself now loses much less, and the loss has moved to earlier grades inside primary: fixing the last year alone no longer buys anything.")
  };
 }
});

ana({
 t: ["قبل الابتدائي: 27.7% من الأطفال بس، مقابل 96.8% بيكملوا الابتدائي", "Pre-primary: 27.7% of children, against 96.8% who finish primary"],
 s: ["صافي الالتحاق قبل الابتدائي كنسبة من إتمام الابتدائي، ونموه من 1999، وترتيب مصر بين الدول اللي عندها رقم.",
     "Net pre-primary enrolment as a share of primary completion, its growth since 1999, and Egypt's rank among the countries with a value."],
 inds: ["NER.02.CP", "CR.1"],
 run: function () {
  var p = latest("NER.02.CP", "EGY"), c = latest("CR.1", "EGY"), p0 = earliest("NER.02.CP", "EGY", 1999);
  if (!p || !c || !p0) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var share = safeDiv(p.v, c.v) * 100, gain = p.v - p0.v, mult = safeDiv(p.v, p0.v);
  var r = rankOf("NER.02.CP", "EGY"), n = rankAt("NER.02.CP").length, top = bestOf("NER.02.CP");
  return {
   html: figs([
     [t("قبل الابتدائي " + p.y, "Pre-primary " + p.y), fmt(p.v, 1), "%", nd("NER.02.CP")],
     [t("إتمام الابتدائي " + c.y, "Primary completion " + c.y), fmt(c.v, 1), "%", nd("CR.1")],
     [t("النسبة بينهم", "The ratio between them"), fmt(share, 1) + "%", "", t("من كل 100 مكمّل", "of every 100 completers")],
     [t("من " + p0.y + " لـ" + p.y, p0.y + " to " + p.y), sgn(gain, 1), t("نقطة مئوية", "percentage points"), t("×", "x") + fmt(mult, 2)]
   ]) + (r ? cap(t("ترتيب مصر: " + r.rank + " من " + n + " دول عندها رقم. أعلى دولة: " + cname(top.cty) + " بـ" + fmt(top.v, 1) + "% سنة " + top.y + "، أي فرق " + pp(top.v - p.v) + ".",
        "Egypt ranks " + r.rank + " of " + n + " countries with a value. The highest is " + cname(top.cty) + " at " + fmt(top.v, 1) + "% in " + top.y + ", a gap of " + pp(top.v - p.v) + ".")) : ""),
   f: "share = NER.02.CP(" + p.y + ") / CR.1(" + c.y + ") × 100 = " + fmt(p.v, 2) + " / " + fmt(c.v, 2) + " × 100 = " + fmt(share, 2) + "%\ngrowth = " + fmt(p.v, 2) + " − " + fmt(p0.v, 2) + " = " + fmt(gain, 2) + " pp over " + (p.y - p0.y) + " years (×" + fmt(mult, 2) + ")",
   as: t("صافي الالتحاق قبل الابتدائي بيعدّ الأطفال في سن البرنامج، ومش بيقول جودة البرنامج ولا مدته. الرقمان من سنتين مختلفتين إذا اختلفت آخر سنة لكل مؤشر، وده مذكور جنب كل رقم.",
         "Net pre-primary enrolment counts children of the programme's official age; it says nothing about the quality or length of the programme. The two figures come from different years where the latest year differs, and each is labelled with its own year."),
   cn: t("مصر عندها " + fmt(p.v, 1) + "% من الأطفال في سن قبل الابتدائي داخل البرنامج سنة " + p.y + "، مقابل " + fmt(c.v, 1) + "% بيكملوا الابتدائي. يعني كل 100 طفل بيكمل الابتدائي، حوالي " + fmt(share, 0) + " بس كانوا في أي تعليم منظم قبلها. المرحلة اللي المنظومة أضعف فيها هي اللي قبل ما العدّ يبدأ، والفرق عن أعلى دولة في المجموعة " + pp(top.v - p.v) + ".",
        "Egypt has " + fmt(p.v, 1) + "% of pre-primary-age children in a programme in " + p.y + ", against " + fmt(c.v, 1) + "% completing primary. For every 100 children who finish primary, about " + fmt(share, 0) + " were in any organised education before it. The weakest stage is the one before the count starts, and the gap to the group's highest is " + pp(top.v - p.v) + ".")
  };
 }
});

ana({
 t: ["لو إتمام الابتدائي كمّل بنفس معدل 2015–2024", "If primary completion keeps its 2015–2024 pace"],
 s: ["إسقاط حسابي لمعدل إتمام الابتدائي حتى 2030 بالسقف 100%، وحساب عكسي: إيه المعدل المطلوب للوصول لـ100% سنة 2030.",
     "An arithmetic projection of primary completion to 2030 with the 100% ceiling, and the reverse calculation: what rate reaches 100% in 2030."],
 inds: ["CR.1"],
 run: function () {
  var S = simBlock({ code: "CR.1", horizon: 2030, from: 2015, mode: "add", cap: 100, target: 100 });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return {
   html: S.html,
   as: t("المعدل المستخدم هو التغير المرصود 2015–" + S.L.y + " موزّع بالتساوي على السنين، والسقف 100% مفروض لأن المؤشر نسبة من الفئة العمرية. مفيش هنا أي افتراض عن سياسة أو تمويل أو تغيّر في تعريف المؤشر.",
         "The rate used is the observed 2015–" + S.L.y + " change spread evenly across the years, and the 100% ceiling is imposed because the indicator is a share of an age group. No assumption is made about policy, financing or a change in the indicator's definition."),
   cn: t("بمعدل " + fmt(S.shown, 2) + " نقطة في السنة من " + fmt(S.L.v, 1) + "% سنة " + S.L.y + "، الحساب بيوصل 100% سنة " + Math.round(S.L.y + safeDiv(100 - S.L.v, S.rate)) + "، وأي حاجة بعده بتخبط في السقف. عشان توصل 100% سنة " + S.hz + " بالظبط محتاج " + fmt(S.need, 2) + " نقطة في السنة، وده " + (S.need < S.rate ? t("أقل", "slower") : t("أعلى", "faster")) + " من اللي اتحقق فعلاً. يعني الهدف مش بيتطلب تسريع، لكن آخر نقطة في النسبة هي أصعب نقطة.",
        "At " + fmt(S.shown, 2) + " points a year from " + fmt(S.L.v, 1) + "% in " + S.L.y + ", the arithmetic reaches 100% around " + Math.round(S.L.y + safeDiv(100 - S.L.v, S.rate)) + ", and anything after that hits the ceiling. To land exactly on 100% in " + S.hz + " needs " + fmt(S.need, 2) + " points a year, " + (S.need < S.rate ? t("slower", "slower") : t("faster", "faster")) + " than what was actually achieved. The target does not demand acceleration; the last point of the share is the hardest one.")
  };
 }
});
