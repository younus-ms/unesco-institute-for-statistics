/* ============================================================================
   Section 6 — مصر بين الجيران وإلى الأمام / Across indicators and forward
   ========================================================================== */
sec("cross", "عبر المؤشرات وإلى الأمام", "Across indicators and forward");

var HEAD = ["CR.1", "CR.2", "CR.3", "ROFST.1.CP", "ROFST.3.CP", "NER.02.CP", "GER.5T8",
            "LR.AG15T24", "LR.AG15T99", "PTRHC.1", "TRTP.1", "READ.PRIMARY", "MATH.PRIMARY"];

ana({
 t: ["ترتيب مصر في المؤشرات الرئيسية", "Egypt's rank across the headline indicators"],
 s: ["جدول واحد: قيمة مصر، سنة كل قيمة، ومرتبتها بين الدول العشر، لكل مؤشر رئيسي.", "One table: Egypt's value, its year, and its rank among the ten countries for each headline indicator."],
 inds: HEAD,
 per: ["زي كشف درجات في آخر السنة: كل مادة ليها درجة وترتيب، والترتيب مش معناه نفس الشيء في كل مادة لأن عدد اللي عندهم درجة بيختلف.",
       "Like an end-of-year report card: every subject has a mark and a rank, and rank does not mean the same thing across subjects because the number of competitors differs."],
 run: function () {
  var rows = HEAD.map(function (code) {
    var L = latest(code, "EGY"), r = rankOf(code, "EGY"), n = rankAt(code).length;
    return [esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>",
      L ? fmt(L.v, IND[code].dec) : "—", L ? String(L.y) : "—", r ? r.rank + " / " + n : "—"];
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("قيمة مصر", "Egypt"), t("السنة", "Year"), t("المرتبة", "Rank")], rows),
   f: "rank = position of Egypt's latest value among the countries that have a value for the same indicator",
   as: t("الترتيب على آخر سنة لكل دولة، ومش سنة موحدة. في مؤشرات رقمها أقل أفضل (زي خارج المدرسة ونسبة التلاميذ للمعلمين)، فالمقارنة بالترتيب لازم تتقرأ مع اتجاه المؤشر المكتوب في شرحه.",
         "The rank uses each country's latest year, not a common one. Some indicators are better when lower (out-of-school rate, pupil-teacher ratio), so the rank must be read together with the indicator's stated direction."),
   cn: t("الجدول بيوريك بسرعة فين مصر قوية وفين متأخرة: المؤشرات اللي فيها مرتبة قريبة من 1 أو من الآخر هي اللي تستحق النظر الأول، والباقي في النص بيقول إن الفرق مش كبير.",
        "The table shows quickly where Egypt is strong and where it lags: indicators near rank 1 or near the bottom deserve attention first, and those in the middle say the difference is not large.")
  };
 }
});

ana({
 t: ["مين اتحسن ومين اتأخر منذ 2000", "What improved and what slipped since 2000"],
 s: ["اتجاه كل مؤشر رئيسي لمصر من أول سنة بعد 2000 لآخر سنة، ومقارنة الاتجاه بما هو أفضل.", "The direction of every headline indicator for Egypt from the first year after 2000 to the latest, with what “better” means for each."],
 inds: HEAD,
 per: ["زي ما تقرا تقرير طبي فيه تحاليل كتير: مش كل رقم نزل معناه تحسن — لازم تعرف اتجاه كل تحليل.",
       "Like reading a medical report with many tests: not every falling number is an improvement; you need to know each test's direction."],
 run: function () {
  var lowerBetter = { "ROFST.1.CP": 1, "ROFST.2.CP": 1, "ROFST.3.CP": 1, "PTRHC.1": 1, "PTRHC.2T3": 1 };
  var rows = [];
  HEAD.forEach(function (code) {
    var g = chg(code, "EGY", 2000, 9999);
    if (!g.ok) return;
    var good = lowerBetter[code] ? (g.d < 0) : (g.d > 0);
    rows.push([esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>",
      fmt(g.a, IND[code].dec) + " (" + g.y0 + ")", fmt(g.b, IND[code].dec) + " (" + g.y1 + ")",
      sgn(g.d, IND[code].dec),
      good ? '<span class="badge">' + t("تحسن", "better") + "</span>" : '<span class="badge missing">' + t("تراجع", "worse") + "</span>"]);
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("أول قيمة", "First"), t("آخر قيمة", "Last"), t("التغير", "Change"), t("الاتجاه", "Direction")], rows),
   f: "change = value(latest) − value(first year ≥ 2000)\nbetter = change has the sign that improves the indicator",
   as: t("الاتجاه محسوب على أول وآخر قيمة فقط، ومش على كل سنة؛ فممكن يكون فيه تعرج في النص مش ظاهر في الجدول. المؤشرات اللي رقمها أقل أفضل معلّمة بذلك في الحساب.",
         "The direction uses only the first and last value, not every year, so a wavy middle is not visible here. Indicators where lower is better are flagged in the calculation."),
   cn: t("الجدول بيقول بسرعة إيه اللي اتحسن فعلاً وإيه اللي تراجع بالمعنى الصحيح للمؤشر — وده الفرق بين «الرقم زاد» و«الوضع اتحسن».",
        "The table says quickly what genuinely improved and what slipped in the sense that matters for each indicator, which is the difference between “the number rose” and “things got better”.")
  };
 }
});

ana({
 t: ["إسقاط إتمام الثانوي إلى 2035", "Projecting upper-secondary completion to 2035"],
 s: ["من آخر رقم مقاس، بالمعدل التاريخي نفسه، مع فصل المقاس عن الإسقاط.", "From the latest measured value, at its own historical rate, keeping measured and projected apart."],
 inds: ["CR.3"],
 per: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة: مفيد للتخطيط، ومش وعد.",
       "Like working out your arrival time at your current pace: useful for planning, not a promise."],
 run: function () {
  var L = latest("CR.3", "EGY"), hr = histRate("CR.3", "EGY");
  if (!L || !hr) return { html: note(t("مفيش معدل تاريخي كافي.", "No sufficient historical rate.")) };
  var pr = project("CR.3", "EGY", 2035, hr.r);
  var end = pr.pts[pr.pts.length - 1];
  var target = latest("CR.3", "EGY");
  var best = bestOf("CR.3");
  return {
   html: figs([
     [t("الأساس", "Base"), fmt(L.v, 1) + "%", t("سنة ", "year ") + L.y, t("مقاس", "measured")],
     [t("المعدل التاريخي", "Historical rate"), (hr.r * 100).toFixed(2) + "%", t("في السنة", "per year"), t("من " + hr.c.y0 + " لـ" + hr.c.y1, hr.c.y0 + " to " + hr.c.y1)],
     [t("إسقاط 2035", "Projection 2035"), fmt(end[1], 1) + "%", t("حساب", "arithmetic"), t("مش رقم منشور", "not a published figure")]
   ]) + (best ? figs([[t("أفضل نظير اليوم", "Best peer today"), fmt(best.v, 1) + "%", t("سنة ", "year ") + best.y, cname(best.cty)]]) : ""),
   f: "completion(t) = completion(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nr = " + (hr.r * 100).toFixed(3) + "% per year",
   as: t("المعدل ثابت، ومفيش تغيير في السياسة ولا في التركيبة السكانية. المعدل نفسه محسوب من سنة أولى وآخر سنة فقط، فممكن يكون متأثر بنقطتين.",
         "The rate is constant, and neither policy nor demography changes. The rate itself comes from only a first and a last year, so two points can drive it."),
   cn: t("لو استمر نفس المعدل، إتمام الثانوي يوصل " + fmt(end[1], 1) + "% سنة 2035. " +
        (best && end[1] < best.v ? t("ده لسه أقل من أفضل نظير اليوم (" + fmt(best.v, 1) + "%)، يعني اللحاق محتاج أسرع من المعدل التاريخي.",
                                     "That is still below today's best peer (" + fmt(best.v, 1) + "%), so catching up needs more than the historical pace.")
                                 : t("ده هيقرب أو يعدي أفضل نظير اليوم، لو مافيش تعطيل.", "That would approach or pass today's best peer, absent a shock.")) , "At the same rate, upper-secondary completion reaches " + fmt(end[1], 1) + "% in 2035. " + (best && end[1] < best.v ? "That is still below the best peer today (" + fmt(best.v, 1) + "%), so catching up needs more than the historical pace." : "That would approach or pass the best peer today, absent a shock.")) + t(" المصدر: ", " Source: ") + pub() + "." + t(" الإسقاط حساب البرنامج.", " The projection is the app's arithmetic.")
  };
 }
});

ana({
 t: ["كام سنة للحاق بأفضل نظير في إتمام الثانوي", "How many years to catch the best peer on upper-secondary completion"],
 s: ["بمعدل التحسن التاريخي لمصر، وبفارقها عن أفضل نظير اليوم.", "Using Egypt's historical pace and its gap to today's best peer."],
 inds: ["CR.3"],
 per: ["زي ما تحسب كام سنة تحتاج عشان توصل لمستوى زميلك لو مشيت بنفس سرعتك الحالية وهو واقف مكانه.",
       "Like working out how many years you need to reach a colleague's level if you keep your pace and they stand still."],
 run: function () {
  var L = latest("CR.3", "EGY"), hr = histRate("CR.3", "EGY"), best = bestOf("CR.3");
  if (!L || !hr || !best || hr.r <= 0) return { html: note(t("مفيش معدل موجب أو مفيش نظير.", "No positive rate or no peer.")) };
  var yrs = yearsTo(best.v, L.v, hr.r);
  return {
   html: figs([
     [t("قيمة مصر", "Egypt"), fmt(L.v, 1) + "%", t("سنة ", "year ") + L.y, ""],
     [t("أفضل نظير", "Best peer"), fmt(best.v, 1) + "%", t("سنة ", "year ") + best.y, cname(best.cty)],
     [t("سنين اللحاق", "Years to catch up"), yrs === null ? "—" : fmt(yrs, 1), t("سنة", "years"), t("بمعدل " + (hr.r * 100).toFixed(2) + "% سنوياً", "at " + (hr.r * 100).toFixed(2) + "% a year")]
   ]),
   f: "years = ln(target / current) / ln(1 + r)",
   as: t("الحساب بيفترض إن أفضل نظير واقف مكانه، وإن مصر هتستمر بنفس المعدل. الاتنين مش مضمونين: النظير ممكن يتحسن، ومصر ممكن تتباطأ.",
         "The calculation assumes the best peer stands still and Egypt keeps its rate. Neither is guaranteed: the peer may improve and Egypt may slow."),
   cn: t("بمعدل " + (hr.r * 100).toFixed(2) + "% سنوياً، اللحاق بأفضل نظير اليوم (" + cname(best.cty) + ") بياخد حوالي " + (yrs === null ? "—" : fmt(yrs, 1)) + " سنة. " +
        "ده حساب خطي على معدل أسّي، ومش خطة — لكنه بيقول إن الفرق مش بيتقفل في سنة ولا سنتين.",
        "At " + (hr.r * 100).toFixed(2) + "% a year, catching today's best peer (" + cname(best.cty) + ") takes about " + (yrs === null ? "—" : fmt(yrs, 1)) + " years. " +
        "That is arithmetic on an exponential rate, not a plan, but it says the gap does not close in a year or two.")
  };
 }
});

ana({
 t: ["إسقاط الالتحاق بالتعليم العالي إلى 2035", "Projecting tertiary enrolment to 2035"],
 s: ["نفس المنهج على إجمالي الالتحاق بالتعليم العالي.", "The same method for gross tertiary enrolment."],
 inds: ["GER.5T8"],
 per: ["زي ما تمد خط في رسم بياني بنفس الميل: بيمد الاتجاه، ومش بيتوقع تغيير في السياسة.",
       "Like extending a line on a chart at the same slope: it continues the trend, and does not anticipate a policy change."],
 run: function () {
  var L = latest("GER.5T8", "EGY"), hr = histRate("GER.5T8", "EGY");
  if (!L || !hr) return { html: note(t("مفيش معدل تاريخي كافي.", "No sufficient historical rate.")) };
  var pr = project("GER.5T8", "EGY", 2035, hr.r), end = pr.pts[pr.pts.length - 1];
  return {
   html: figs([
     [t("الأساس", "Base"), fmt(L.v, 1) + "%", t("سنة ", "year ") + L.y, t("مقاس", "measured")],
     [t("المعدل التاريخي", "Historical rate"), (hr.r * 100).toFixed(2) + "%", t("في السنة", "per year"), t("من " + hr.c.y0 + " لـ" + hr.c.y1, hr.c.y0 + " to " + hr.c.y1)],
     [t("إسقاط 2035", "Projection 2035"), fmt(end[1], 1) + "%", t("حساب", "arithmetic"), t("مش رقم منشور", "not a published figure")]
   ]),
   f: "GER(t) = GER(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nr = " + (hr.r * 100).toFixed(3) + "% per year",
   as: t("المؤشر إجمالي وممكن يعدّي 100%، فالنمو المستمر مش مستحيل حسابياً لكنه محدود بالقدرة الاستيعابية للجامعات.",
         "The indicator is gross and can exceed 100%, so continued growth is arithmetically possible but limited by university capacity."),
   cn: t("لو استمر نفس المعدل، الالتحاق بالتعليم العالي يوصل " + fmt(end[1], 1) + "% سنة 2035. الرقم ده بيتوقف على إتمام الثانوي قبل أي حاجة: مفيش جامعة بتستقبل طالب مش مكمّل ثانوي.",
        "At the same rate, tertiary enrolment reaches " + fmt(end[1], 1) + "% in 2035. That number depends on upper-secondary completion before anything else: no university admits a student who did not finish secondary.")
  };
 }
});

ana({
 t: ["إسقاط خارج المدرسة في سن الثانوي", "Projecting the upper-secondary out-of-school rate"],
 s: ["إسقاط حسابي لنسبة الشباب خارج المدرسة في سن الثانوي، ومقارنتها بالهدف الصفري.", "An arithmetic projection of the upper-secondary-age out-of-school rate, set against a zero target."],
 inds: ["ROFST.3.CP"],
 per: ["زي ما تحسب إمتى الحوض يفضى لو الحنفية بتصرف بنفس المعدل: حساب، مش وعد.",
       "Like working out when a tank empties at the current outflow: arithmetic, not a promise."],
 run: function () {
  var L = latest("ROFST.3.CP", "EGY"), hr = histRate("ROFST.3.CP", "EGY");
  if (!L || !hr) return { html: note(t("مفيش معدل تاريخي كافي.", "No sufficient historical rate.")) };
  var pr = project("ROFST.3.CP", "EGY", 2035, hr.r), end = pr.pts[pr.pts.length - 1];
  return {
   html: figs([
     [t("الأساس", "Base"), fmt(L.v, 1) + "%", t("سنة ", "year ") + L.y, t("مقاس", "measured")],
     [t("المعدل التاريخي", "Historical rate"), (hr.r * 100).toFixed(2) + "%", t("في السنة", "per year"), t("من " + hr.c.y0 + " لـ" + hr.c.y1, hr.c.y0 + " to " + hr.c.y1)],
     [t("إسقاط 2035", "Projection 2035"), fmt(end[1], 1) + "%", t("حساب", "arithmetic"), t("مش رقم منشور", "not a published figure")]
   ]),
   f: "outOfSchool(t) = outOfSchool(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nr = " + (hr.r * 100).toFixed(3) + "% per year",
   as: t("المعدل محسوب من أول وآخر سنة فقط. النسبة بتقترب من الصفر بحدود حسابية ولا بتوصلها في المدة دي، والمعدل مش هيبقى ثابت في الواقع عند المستويات الصغيرة.",
         "The rate comes from the first and last year only. A share approaches zero asymptotically and does not reach it in this span, and the rate will not stay constant at small levels in reality."),
   cn: t("بالمعدل التاريخي، النسبة تبقى " + fmt(end[1], 1) + "% سنة 2035 مقابل " + fmt(L.v, 1) + "% سنة " + L.y + ". " +
        (end[1] > 10 ? t("ده بعيد عن الصفر، فإتمام الثانوي للجميع مش هيحصل بالوتيرة الحالية.", "That is far from zero, so universal upper-secondary completion will not happen at the current pace.")
                     : t("ده قريب من الصفر، لكن الوصول للصفر بيحتاج سياسة مش استمرار اتجاه.", "That is close to zero, but reaching zero needs policy, not just a continued trend.")) , "At the historical rate the share falls to " + fmt(end[1], 1) + "% in 2035, against " + fmt(L.v, 1) + "% in " + L.y + ". " + (end[1] > 10 ? "That is far from zero, so universal upper-secondary completion will not happen at the current pace." : "That is close to zero, but reaching zero needs policy, not just a continued trend.")) + t(" المصدر: ", " Source: ") + pub() + "." + t(" الإسقاط حساب البرنامج.", " The projection is the app's arithmetic.")
  };
 }
});

ana({
 t: ["مؤشر المسافة عن الأفضل: مصر في 8 مؤشرات", "Distance to the best: Egypt across eight indicators"],
 s: ["لكل مؤشر، الفرق بين مصر وأفضل قيمة في المجموعة، كنسبة من أفضل قيمة — مجموع في رقم واحد.", "For each indicator, the gap between Egypt and the best value in the group, as a share of the best value, summed into one number."],
 inds: ["CR.1", "CR.3", "ROFST.1.CP", "ROFST.3.CP", "NER.02.CP", "GER.5T8", "LR.AG15T24", "PTRHC.1"],
 per: ["زي ما تجمع مسافاتك عن كل علامة في الطريق في رقم واحد: بيقول إنت بعيد قد إيه إجمالاً، ومش بيقول الطريق الصعب فين.",
       "Like adding up your distance to every waypoint into one number: it says how far overall, not where the hard part is."],
 run: function () {
  var spec = [["CR.1", 1], ["CR.3", 1], ["ROFST.1.CP", -1], ["ROFST.3.CP", -1], ["NER.02.CP", 1], ["GER.5T8", 1], ["LR.AG15T24", 1], ["PTRHC.1", -1]];
  var rows = [], total = 0, n = 0;
  spec.forEach(function (s) {
    var code = s[0], dir = s[1];
    var rowsAll = rankAt(code, 9999, dir > 0 ? "desc" : "asc");
    var eg = null;
    rowsAll.forEach(function (r) { if (r.cty === "EGY") eg = r; });
    if (!eg || !rowsAll.length) return;
    var best = rowsAll[0];
    var gap = dir > 0 ? (best.v - eg.v) : (eg.v - best.v);
    var rel = best.v !== 0 ? (gap / Math.abs(best.v)) * 100 : null;
    if (rel === null) return;
    total += rel; n++;
    rows.push([esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", fmt(eg.v, IND[code].dec) + " (" + eg.y + ")",
      fmt(best.v, IND[code].dec) + " (" + best.y + ")", fmt(rel, 1) + "%"]);
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("مصر", "Egypt"), t("الأفضل في المجموعة", "Best in group"), t("المسافة النسبية", "Relative distance")], rows) +
     figs([[t("متوسط المسافة", "Mean distance"), fmt(n ? total / n : null, 1), "%", n + t(" مؤشراً", " indicators")]]),
   f: "distance(code) = |best − Egypt| / |best| × 100   (direction-corrected: lower is better for out-of-school and pupil-teacher ratios)\naverage = Σ distance / number of indicators",
   as: t("المسافة نسبة من قيمة الأفضل، فمؤشر بأرقام كبيرة بيوزن أكتر من مؤشر بأرقام صغيرة. الرقم ده مؤشر تجميعي من صنع البرنامج، ومش مقياس معتمد عند أي جهة.",
         "The distance is a share of the best value, so an indicator with large numbers weighs more than one with small numbers. This aggregate is the app's own construction, not an official index."),
   cn: t("متوسط المسافة النسبية " + fmt(n ? total / n : null, 1) + "% على " + n + " مؤشراً. الرقم ده بيقول إن مصر مش في القاع ولا في القمة، لكنه مايقولش أي مؤشر هو الأولوية — الجدول فوق بيقول ده.",
        "The mean relative distance is " + fmt(n ? total / n : null, 1) + "% across " + n + " indicators. It says Egypt is neither at the bottom nor at the top, but it does not say which indicator is the priority: the table above does.")
  };
 }
});

ana({
 t: ["مصر مقابل وسيط النظراء في عشرة مؤشرات", "Egypt against the peer median on ten indicators"],
 s: ["الفرق عن وسيط التسع دول التانية في عشرة مؤشرات، بالنقطة المئوية.", "The difference from the median of the other nine countries across ten indicators, in percentage points."],
 inds: ["CR.1", "CR.3", "ROFST.1.CP", "ROFST.3.CP", "NER.02.CP", "GER.5T8", "LR.AG15T24", "PTRHC.1", "TRTP.1", "XGDP.FSGOV"],
 per: ["زي ما تقارن نفسك بمتوسط الفصل: مش لازم تكون الأول، المهم تعرف إنت فوق ولا تحت، وبكام.",
       "Like comparing yourself with the class median: you need not be first, what matters is whether you are above or below, and by how much."],
 run: function () {
  var codes = ["CR.1", "CR.3", "ROFST.1.CP", "ROFST.3.CP", "NER.02.CP", "GER.5T8", "LR.AG15T24", "PTRHC.1", "TRTP.1", "XGDP.FSGOV"];
  var rows = [];
  codes.forEach(function (code) {
    var L = latest(code, "EGY"), m = peerMedian(code);
    if (!L || m === null) { rows.push([esc(iname(code)), "—", "—", "—"]); return; }
    rows.push([esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>", fmt(L.v, IND[code].dec) + " (" + L.y + ")", fmt(m, IND[code].dec), sgn(L.v - m, IND[code].dec)]);
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("مصر", "Egypt"), t("وسيط النظراء", "Peer median"), t("الفرق", "Difference")], rows),
   f: "median = middle value of the nine peers' latest values\ndifference = Egypt − median",
   as: t("الوسيط محسوب على آخر سنة لكل نظير، وهي سنين مختلفة. المؤشرات اللي رقمها أقل أفضل (خارج المدرسة، تلاميذ/معلم) الفرق فيها لازم يتقرأ بالعكس.",
         "The median uses each peer's latest year, and those years differ. For indicators where lower is better (out of school, pupils per teacher) the sign must be read the other way."),
   cn: t("الجدول بيقول فين مصر فوق الوسيط وفين تحته. الأرقام السالبة في مؤشرات «أقل أفضل» معناها إن مصر أحسن، والأرقام الموجبة فيها معناها إنها أسوأ — وده سبب إن اتجاه كل مؤشر مكتوب في شرحه.",
        "The table shows where Egypt sits above and below the median. Negative values on “lower is better” indicators mean Egypt is better, and positive ones mean it is worse, which is why each indicator's direction is stated in its explanation.")
  };
 }
});

ana({
 t: ["جودة الدليل: كام سنة لكل مؤشر", "The quality of the evidence: how many years each indicator has"],
 s: ["عدد السنوات اللي فيها رقم فعلي لمصر في كل مؤشر، مرتبة من الأطول للأقصر.", "The number of years with a real value for Egypt in each indicator, longest first."],
 inds: HEAD,
 per: ["زي ما تحكم على صورة من عدد البكسلات: كل ما النقط أكتر، الصورة أوضح، والاستنتاج أقوى.",
       "Like judging a photo by its pixel count: the more points, the clearer the picture and the stronger the conclusion."],
 run: function () {
  var rows = CODES.map(function (c) { var cv = coverage(c, "EGY"); return { c: c, n: cv.n, y0: cv.y0, y1: cv.y1, miss: cv.missing.length }; })
    .sort(function (a, b) { return b.n - a.n; });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("سنوات فيها رقم", "Years with a value"), t("من", "From"), t("إلى", "To"), t("سنوات ناقصة", "Missing")],
     rows.map(function (r) { return [esc(iname(r.c)) + '<div class="prov">' + nd(r.c) + "</div>", String(r.n), r.y0 === null ? "—" : String(r.y0), r.y1 === null ? "—" : String(r.y1), String(r.miss)]; })),
   f: "years with a value = number of published points between the first and last published year",
   as: t("عدد النقط مش معناه جودة القياس: مؤشر ممكن يكون عنده 45 سنة كلها نماذج، ومؤشر تاني 7 سنين كلها مسوح. النوع مكتوب في صفحة المصادر.",
         "The number of points is not the quality of the measurement: one indicator may have 45 modelled years and another 7 survey years. The kind is stated on the sources screen."),
   cn: t("أطول السلاسل هي مؤشرات النسبة والنماذج (40+ سنة)، وأقصرها مؤشرات الكفاءة والمسوح الخُمسية (سنة إلى سبع). أي حديث عن اتجاه في القصيرة لازم يكون حذر.",
        "The longest series are the ratios and modelled series (40+ years) and the shortest are proficiency and quintile measures (one to seven years). Any talk of a trend in the short ones must be cautious.")
  };
 }
});

ana({
 t: ["أكبر قفزة من سنة لسنة: فحص جودة بيانات", "The largest year-on-year jump: a data-quality check"],
 s: ["أكبر تغير نسبي في سنة واحدة داخل سلاسل مصر، وأكبر تغير في المجموعة كلها.", "The largest relative change in a single year inside Egypt's series, and the largest across the whole group."],
 inds: ["ROFST.1.CP", "CR.1"],
 per: ["زي ما تلاحظ إن وزنك زاد 5 كيلو في يوم: ممكن يكون حقيقي، لكن الأغلب إن الميزان اتغير أو اللبس اتغير. الرقم بيستحق سؤال قبل الاستنتاج.",
       "Like noticing you gained five kilos in a day: possible, but more likely the scale or the clothes changed. The number deserves a question before a conclusion."],
 run: function () {
  var big = [];
  CODES.forEach(function (code) {
    CTC.forEach(function (c) {
      var ys = years(code, c);
      for (var i = 1; i < ys.length; i++) {
        if (ys[i] - ys[i - 1] !== 1) continue;
        var a = val(code, c, ys[i - 1]), b = val(code, c, ys[i]);
        if (a === null || b === null || a <= 0 || b <= 0) continue;
        var r = b / a;
        if (r > 1.5 || r < 0.67) big.push({ code: code, c: c, y: ys[i], a: a, b: b, r: r });
      }
    });
  });
  big.sort(function (x, y) { return Math.abs(Math.log(y.r)) - Math.abs(Math.log(x.r)); });
  var eg = big.filter(function (x) { return x.c === "EGY"; }).slice(0, 8);
  var rows = (eg.length ? eg : big.slice(0, 8)).map(function (x) {
    return [esc(cname(x.c)), esc(iname(x.code)) + '<div class="prov">' + nd(x.code) + "</div>", String(x.y),
      fmt(x.a, IND[x.code].dec) + " → " + fmt(x.b, IND[x.code].dec), "×" + fmt(x.r, 2)];
  });
  return {
   html: tbl([t("الدولة", "Country"), t("المؤشر", "Indicator"), t("السنة", "Year"), t("من → إلى", "From → to"), t("المضاعف", "Ratio")], rows) +
     figs([[t("عدد القفزات الكبيرة في المجموعة", "Large jumps in the group"), String(big.length), t("قفزة", "jumps"), t("أكبر من 50% في سنة", "over 50% in one year")]]),
   f: "jump(y) = value(y) / value(y−1), flagged when above 1.5 or below 0.67",
   as: t("القفزة الكبيرة مش بالضرورة خطأ: ممكن تكون تغيير تعريف، أو تغطية إبلاغ جديدة، أو أزمة حقيقية (زي إغلاق مدارس). البرنامج بيعرضها كإشارة للمراجعة، ومش بيعدّلها.",
         "A large jump is not necessarily an error: it can be a definition change, new reporting coverage, or a real crisis such as school closures. The app shows it as a review signal and does not adjust it."),
   cn: t("فيه " + big.length + " قفزة كبيرة في المجموعة. واحدة منها في فلسطين 2024 في نسبة الأطفال خارج المدرسة، والانقطاع ده متسق مع إغلاق مدارس في سنة واحدة، لكن المصدر مايقدّمش تفسير — والبرنامج مايخترعش تفسير.",
        "There are " + big.length + " large jumps in the group. One is Palestine in 2024 on the out-of-school rate, a break consistent with schools closing within a single year, but the source offers no explanation and the app does not invent one.")
  };
 }
});

ana({
 t: ["خط الأنابيب: من الثانوي للتعليم العالي", "The pipeline: from upper secondary to tertiary"],
 s: ["إتمام الثانوي مقابل الالتحاق بالتعليم العالي لمصر، والنسبة بينهم.", "Upper-secondary completion against tertiary enrolment for Egypt, and the ratio between them."],
 inds: ["CR.3", "GER.5T8"],
 per: ["زي ما تقيس كام واحد من اللي خلصوا مرحلة بيدخل المرحلة اللي بعدها: بيقول فين الحلقة الضعيفة في السلسلة.",
       "Like measuring how many who finish one stage enter the next: it shows where the chain is weak."],
 run: function () {
  var c = latest("CR.3", "EGY"), t2 = latest("GER.5T8", "EGY");
  if (!c || !t2) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var ratio = safeDiv(t2.v, c.v);
  return {
   html: figs([
     [t("إتمام الثانوي", "Upper secondary completion"), fmt(c.v, 1), "%", t("سنة ", "year ") + c.y],
     [t("الالتحاق بالتعليم العالي", "Tertiary enrolment"), fmt(t2.v, 1), "%", t("سنة ", "year ") + t2.y],
     [t("النسبة بينهم", "Ratio"), ratio === null ? "—" : fmt(ratio, 2), "×", t("إجمالي مقابل إتمام", "gross against completion")]
   ]),
   f: "ratio = tertiary gross enrolment ratio / upper secondary completion rate",
   as: t("المؤشرين مش على نفس المقام: إتمام الثانوي نسبة من فئة عمرية، والالتحاق العالي إجمالي نسبة من فئة عمرية تانية. النسبة بينهم إشارة على حجم الانتقال، مش معدل انتقال دقيق.",
         "The two do not share a denominator: completion is a share of one age group and tertiary enrolment a gross ratio of another. Their ratio signals the size of the transition, not an exact transition rate."),
   cn: t("النسبة " + (ratio === null ? "—" : fmt(ratio, 2)) + "×. " +
        (ratio !== null && ratio < 1 ? t("الالتحاق بالتعليم العالي أقل من إتمام الثانوي، وده طبيعي لأن مش كل مكمّل ثانوي بيدخل جامعة — لكن الفرق بيقول حجم الفاقد.",
                                        "Tertiary enrolment is below upper-secondary completion, which is normal because not every graduate enters university, but the difference shows the size of the loss.")
                                    : t("الالتحاق بالتعليم العالي أعلى من إتمام الثانوي، وده ممكن لأن المؤشر إجمالي وبيعدّ مسجلين من خارج السن الرسمية.",
                                       "Tertiary enrolment exceeds upper-secondary completion, which is possible because the indicator is gross and counts students outside the official age.")) , "The ratio is " + (ratio === null ? "—" : fmt(ratio, 2)) + "×. " + (ratio !== null && ratio < 1 ? "Tertiary enrolment is below upper-secondary completion, which is normal because not every graduate enters university, but the difference shows the size of the loss." : "Tertiary enrolment exceeds upper-secondary completion, which is possible because the indicator is gross and counts students outside the official age.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["أضعف دليل: المؤشرات اللي تغطيتها أقل من 8 سنوات", "The weakest evidence: indicators with fewer than eight years"],
 s: ["المؤشرات اللي عند مصر فيها أقل من 8 سنوات من البيانات، وسنة آخر رقم.", "The indicators where Egypt has fewer than eight years of data, with the year of the latest value."],
 inds: HEAD,
 per: ["زي ما تعتمد على صورة واحدة بدل فيلم: الصورة بتقول لحظة، والفيلم بيقول اتجاه. المؤشرات دي بتديك لحظات.",
       "Like relying on one photo instead of a film: the photo shows a moment, the film shows a direction. These indicators give you moments."],
 run: function () {
  var rows = CODES.map(function (c) { var cv = coverage(c, "EGY"); return { c: c, n: cv.n, y1: cv.y1 }; })
    .filter(function (r) { return r.n > 0 && r.n < 8; })
    .sort(function (a, b) { return a.n - b.n; });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("سنوات", "Years"), t("آخر سنة", "Latest year"), t("المجموعة", "Theme")],
     rows.map(function (r) { return [esc(iname(r.c)) + '<div class="prov">' + nd(r.c) + "</div>", String(r.n), String(r.y1), esc(themeName(IND[r.c].theme))]; })),
   as: t("قلّة السنوات مش عيب في المؤشر نفسه: بعض المؤشرات بتتقاس بمسوح كل عدة سنين (زي كفاءة التعلم والتقسيم الخُمسي)، وده طبيعتها.",
         "Few years is not a flaw in the indicator: some are measured by surveys every few years (learning proficiency, quintile splits), which is their nature."),
   cn: t(rows.length + " مؤشراً عند مصر فيها أقل من 8 سنوات. أي رقم من دول ينفع للنقل المباشر والوصف، وماينفعش لاستنتاج اتجاه أو لإسقاط.",
        rows.length + " indicators have fewer than eight years for Egypt. A figure from these can be quoted and described, but cannot support a trend or a projection.")
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — five cross-indicator analyses: an internal
   consistency check, observed against modelled, Egypt's speed against the
   group's, its position inside the group's range, and one projection.
   ------------------------------------------------------------------------- */
ana({
 t: ["الإتمام + خارج المدرسة = 100؟ فحص اتساق بين مؤشرين", "Completion + out of school = 100? A consistency check between two indicators"],
 s: ["جمع نسبة من أكملوا ونسبة من هم خارج المدرسة في نفس المرحلة، ومقارنة الناتج بـ100% لكل مرحلة.",
     "Adding the share who completed and the share out of school at the same stage, and comparing the result with 100% for each stage."],
 inds: ["CR.1", "CR.2", "CR.3", "ROFST.1.CP", "ROFST.2.CP", "ROFST.3.CP"],
 run: function () {
  var rows = [], pairs = [["CR.1", "ROFST.1.CP", t("الابتدائي", "Primary")], ["CR.2", "ROFST.2.CP", t("الإعدادي", "Lower secondary")], ["CR.3", "ROFST.3.CP", t("الثانوي العليا", "Upper secondary")]];
  pairs.forEach(function (p) {
    var c = latest(p[0], "EGY"), o = latest(p[1], "EGY");
    if (!c || !o) { rows.push([p[2], "—", "—", "—", { html: t("مفيش رقم", "no value"), cls: "miss" }]); return; }
    var sum = c.v + o.v, res = sum - 100;
    rows.push([p[2], { html: fmt(c.v, 1) + " (" + c.y + ")", cls: "num" }, { html: fmt(o.v, 1) + " (" + o.y + ")", cls: "num" },
      { html: fmt(sum, 1), cls: "num" }, { html: sgn(res, 1), cls: "num" }]);
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("إتمام", "Completion"), t("خارج المدرسة", "Out of school"), t("المجموع", "Sum"), t("الفرق عن 100", "Gap to 100")], rows) +
     cap(t("لو الرقمين بيقيسوا نفس الفئة العمرية، مجموعهم لازم يقرب من 100%. الفرق بيقول إما إن الفئتين مختلفتين، أو إن فيه تداخل أو فراغ في التغطية.",
          "If the two numbers measured the same age group, their sum would sit near 100%. A difference says either the two groups are not the same, or that there is overlap or a coverage gap.")),
   f: "sum(stage) = CR(stage) + ROFST(stage)\nresidual = sum − 100",
   as: t("مؤشر الإتمام بيتقاس على الفئة اللي المفروض تتخرج، وخارج المدرسة على فئة عمرية محددة للمرحلة. الاتنين مش نفس المجموعة بالضرورة، فالمجموع مش لازم يساوي 100 بالظبط؛ اللي يهم هو حجم الفرق.",
         "Completion is measured on the cohort that should graduate, and the out-of-school rate on the age band of the stage. They are not necessarily the same group, so the sum need not be exactly 100; what matters is the size of the difference."),
   cn: t("المرحلتين الأولى والتانية مجموعهم قريب من 100، لكن في الثانوي العليا المجموع بيعدّي 100 بـ" + fmt((latest("CR.3", "EGY") && latest("ROFST.3.CP", "EGY")) ? (latest("CR.3", "EGY").v + latest("ROFST.3.CP", "EGY").v - 100) : null, 1) + " نقطة. يعني الرقمين بيتكلموا عن فئتين مختلفتين: واحد عن اللي خلصوا، والتاني عن اللي في سن المرحلة بره المدرسة. أي حد يجمعهم في جملة واحدة بيضخّم المشكلة بالرقم ده.",
        "The first two stages sum close to 100, but at upper secondary the sum passes 100 by " + fmt((latest("CR.3", "EGY") && latest("ROFST.3.CP", "EGY")) ? (latest("CR.3", "EGY").v + latest("ROFST.3.CP", "EGY").v - 100) : null, 1) + " points. The two numbers describe different groups: one the share who finished, the other the share of the stage's age band outside school. Adding them in one sentence overstates the problem by exactly that much.")
  };
 }
});

ana({
 t: ["المرصود مقابل النموذجي في خارج المدرسة: النموذج بيقلل الثانوي بـ6.3 نقطة", "Observed against modelled out-of-school: the model undercuts upper secondary by 6.3 points"],
 s: ["الرقم المرصود من المسوح جانب الرقم النموذجي في نفس السنة، للمراحل الثلاث.",
     "The survey-based observed value beside the modelled value for the same year, at the three stages."],
 inds: ["ROFST.1.CP", "ROFST.2.CP", "ROFST.3.CP", "ROFST.MOD.1", "ROFST.MOD.2", "ROFST.MOD.3"],
 run: function () {
  var pairs = [["ROFST.1.CP", "ROFST.MOD.1", t("الابتدائي", "Primary")], ["ROFST.2.CP", "ROFST.MOD.2", t("الإعدادي", "Lower secondary")], ["ROFST.3.CP", "ROFST.MOD.3", t("الثانوي العليا", "Upper secondary")]];
  var rows = [], worst = null;
  pairs.forEach(function (p) {
    var o = latest(p[0], "EGY"), m = val(p[1], "EGY", o ? o.y : 0);
    if (!o || m === null) { rows.push([p[2], "—", "—", "—", "—"]); return; }
    var diff = m - o.v;
    if (worst === null || Math.abs(diff) > Math.abs(worst.d)) worst = { stage: p[2], d: diff, o: o, m: m };
    rows.push([p[2], { html: fmt(o.v, 1) + " (" + o.y + ")", cls: "num" }, { html: fmt(m, 1), cls: "num" }, { html: sgn(diff, 1), cls: "num" }, flagMark(p[0], "EGY", o.y) || "—"]);
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("مرصود", "Observed"), t("نموذجي", "Modelled"), t("الفرق", "Difference"), t("علامة", "Flag")], rows) +
     (worst ? cap(t("أكبر فرق في " + worst.stage + ": النموذج " + fmt(worst.m, 1) + "% والمرصود " + fmt(worst.o.v, 1) + "% سنة " + worst.o.y + ".",
        "The largest difference is at " + worst.stage + ": the model gives " + fmt(worst.m, 1) + "% and the observed value " + fmt(worst.o.v, 1) + "% in " + worst.o.y + ".")) : ""),
   f: "difference(stage) = modelled(stage) − observed(stage)",
   as: t("السلسلة النموذجية بيحسبها المعهد بنموذج إحصائي، والسلسلة المرصودة من مسوح وطنية. الاتنين مش بديلين لبعض: واحد بيغطي كل سنة، والتاني أقرب للقياس المباشر لكن متباعد. البرنامج بيعرضهم منفصلين ومابيخلطهمش.",
         "The modelled series is computed by the Institute with a statistical model; the observed series comes from national surveys. They are not substitutes: one covers every year, the other is closer to direct measurement but sparse. The app shows them separately and never mixes them."),
   cn: t("في الابتدائي والإعدادي الفرق بين النموذج والمرصود أقل من نقطتين، لكن في الثانوي العليا النموذج بيقول " + fmt(worst ? worst.m : null, 1) + "% والمرصود " + fmt(worst ? worst.o.v : null, 1) + "%، أي " + sgn(worst ? worst.d : null, 1) + " نقطة. الفرق ده هو الفرق بين إنك تقول «واحد من كل أربعة» و«واحد من كل تلاتة» — سبب كافي إن الرقم يتقال بمصدره.",
        "At primary and lower secondary the model and the observed value differ by less than two points, but at upper secondary the model gives " + fmt(worst ? worst.m : null, 1) + "% and the observed value " + fmt(worst ? worst.o.v : null, 1) + "%, " + sgn(worst ? worst.d : null, 1) + " points apart. That is the difference between saying one in four and one in three: enough that the number should always be quoted with its source.")
  };
 }
});

ana({
 t: ["مين اتحرك أسرع من وسيط النظراء منذ 2010", "Who moved faster than the peer median since 2010"],
 s: ["تغير مصر في كل مؤشر منذ 2010 جانب وسيط تغير النظراء في نفس المؤشر، ومعرفة فين كانت مصر أسرع وفين أبطأ.",
     "Egypt's change on each indicator since 2010 beside the peers' median change on the same indicator, showing where Egypt was faster and where slower."],
 inds: ["CR.1", "CR.2", "CR.3", "ROFST.1.CP", "ROFST.2.CP", "ROFST.3.CP", "NER.02.CP", "GER.5T8", "LR.AG15T24", "LR.AG15T99", "PTRHC.1", "PTRHC.2T3", "XGDP.FSGOV", "SCHBSP.1.WCOMPUT", "SCHBSP.1.WINTERN", "SCHBSP.2T3.WCOMPUT", "AIR.1.GLAST", "CR.1.Q1"],
 run: function () {
  var LIST = this.inds, lower = /^(ROFST|PTRHC)/, rows = [], better = 0, total = 0;
  LIST.forEach(function (code) {
    var e = chg(code, "EGY", 2010, 9999);
    if (!e.ok) return;
    var ds = [];
    peers().forEach(function (c) { var g = chg(code, c, 2010, 9999); if (g.ok) ds.push(g.d); });
    if (ds.length < 3) return;
    var med = median(ds), good = lower.test(code) ? e.d < med : e.d > med;
    total++; better += good ? 1 : 0;
    rows.push([esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>",
      { html: sgn(e.d, 1) + " (" + e.y0 + "→" + e.y1 + ")", cls: "num" },
      { html: sgn(med, 1), cls: "num" },
      { html: good ? t("أسرع", "faster") : t("أبطأ", "slower"), cls: good ? "num" : "miss" }]);
  });
  return {
   html: figs([
     [t("مصر أسرع في", "Egypt faster on"), String(better), t("مؤشراً", "indicators"), t("من ", "of ") + total],
     [t("مصر أبطأ في", "Egypt slower on"), String(total - better), t("مؤشراً", "indicators"), t("من ", "of ") + total],
     [t("نسبة الأسرع", "Share faster"), fmt(safeDiv(better, total) * 100, 0) + "%", "", t("مقارنة بالوسيط", "against the median")]
   ]) + tbl([t("المؤشر", "Indicator"), t("تغير مصر", "Egypt's change"), t("وسيط النظراء", "Peer median"), t("الحكم", "Verdict")], rows),
   f: "verdict(code) = Egypt change(code, 2010→latest) compared with median(peer change(code, 2010→latest))\nlower is better for " + LIST.filter(function (c) { return lower.test(c); }).length + " of the " + LIST.length + " indicators",
   as: t("كل دولة بتتقاس من أول سنة عندها بعد 2010 لآخر سنة عندها، فالسنين مش واحدة لكل دولة، والوسيط بيجمع نوافذ مختلفة. المؤشرات اللي أقل فيها أحسن (خارج المدرسة، حِمل المعلم) بتتقارن بالعكس. ده وصف للسرعة، مش حكم على السياسة.",
         "Each country is measured from its first year at or after 2010 to its own latest year, so the windows are not the same, and the median mixes different windows. Indicators where lower is better (out-of-school, teacher load) are compared in reverse. This describes speed, not policy."),
   cn: t("مصر كانت أسرع من وسيط النظراء في " + better + " من " + total + " مؤشراً منذ 2010، وأبطأ في " + (total - better) + ". الأسرع كان في الإتمام ومحو الأمية والوصول للصف الأخير، والأبطأ كله في حِمل المعلم وبينة المدارس وإتمام الثانوي العليا — يعني المنظومة بتتحسن في الطلب على التعليم وبتتأخر في القدرة اللي بتستوعبه.",
        "Egypt moved faster than the peer median on " + better + " of " + total + " indicators since 2010 and slower on " + (total - better) + ". It was faster on completion, literacy and reaching the last grade, and slower on every teacher-load and school-infrastructure measure plus upper-secondary completion: the system is improving on demand for schooling and lagging on the capacity that has to absorb it.")
  };
 }
});

ana({
 t: ["موقع مصر جوه مدى المجموعة: من 0% (الأدنى) لـ100% (الأعلى)", "Egypt's position inside the group's range: from 0% (lowest) to 100% (highest)"],
 s: ["لكل مؤشر: أقل دولة وأعلى دولة، وفين مصر بينهم كنسبة من المدى — عشان الفرق يبقى واضح مش مجرد مرتبة.",
     "For each indicator: the lowest and highest country, and where Egypt sits between them as a share of the range, so a gap reads as a size and not just a rank."],
 inds: ["CR.1", "CR.3", "ROFST.3.CP", "GER.5T8", "LR.AG15T99", "PTRHC.1", "XGDP.FSGOV", "SCHBSP.1.WINTERN", "NER.02.CP", "READ.PRIMARY"],
 run: function () {
  var LIST = this.inds, rows = [], below = 0, n = 0;
  var LOWER = { "ROFST.3.CP": 1, "PTRHC.1": 1 };
  LIST.forEach(function (code) {
    var r = rankAt(code);
    if (r.length < 4) return;
    var me = null;
    r.forEach(function (x) { if (x.cty === "EGY") me = x; });
    if (!me) return;
    var lo = r[r.length - 1], hi = r[0], pos = safeDiv(me.v - lo.v, hi.v - lo.v) * 100;
    n++; if (pos < 50) below++;
    rows.push([esc(iname(code)) + '<div class="prov">' + nd(code) + "</div>",
      { html: fmt(lo.v, 1) + " " + esc(cname(lo.cty)), cls: "num" },
      { html: fmt(me.v, 1), cls: "num" },
      { html: fmt(hi.v, 1) + " " + esc(cname(hi.cty)), cls: "num" },
      { html: fmt(pos, 0) + "%", cls: "num" },
      { html: LOWER[code] ? t("الأقل أحسن", "lower better") : t("الأعلى أحسن", "higher better"), cls: "num" }]);
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("الأدنى", "Lowest"), t("مصر", "Egypt"), t("الأعلى", "Highest"), t("موقع مصر", "Egypt's position"), t("الاتجاه", "Direction")], rows) +
     cap(t("الموقع = (مصر − الأدنى) / (الأعلى − الأدنى) × 100. 0% معناه مصر في آخر المجموعة، 100% في أولها. مصر تحت المنتصف في " + below + " من " + n + " مؤشراً هنا. في المؤشرين اللي الأقل فيهم أحسن (حِمل المعلم وخارج المدرسة في الثانوي)، 0% هي أحسن موقع مش أسوأه، والعمود الأخير بيقول الاتجاه.",
        "Position = (Egypt − lowest) / (highest − lowest) × 100. Zero means Egypt is last in the group, 100 means first. Egypt sits below the midpoint on " + below + " of the " + n + " indicators here. On the two where lower is better (teacher load and upper-secondary out-of-school), 0% is the best position rather than the worst, and the last column marks the direction.")),
   f: "position = (Egypt − min) / (max − min) × 100, each country at its own latest year",
   as: t("المدى بيتحسب على الدول العشر بآخر سنة لكل دولة، فالمدى ممكن يكون واسع أو ضيق بسبب سنة قديمة في دولة واحدة. النسبة بتقول الموقع جوه المجموعة، ومش بتقول حاجة عن مستوى عالمي.",
         "The range is computed over the ten countries at each one's latest year, so it can be wide or narrow because of one country's old value. The share says the position inside the group, not a level against any world standard."),
   cn: t("مصر تحت نص المدى في " + below + " من " + n + " مؤشراً، وفوقه في " + (n - below) + ". أضعف موقع ليها في حِمل المعلم وإنترنت المدارس ومحو أمية الكبار، وأقوى موقع في إتمام المراحل مقارنة بالدول اللي عندها بيانات حديثة. الصورة مش «مصر الأخيرة»، لكنها كمان مش «مصر في النص»: الموقع بيتغير بالمؤشر، وده اللي بيخلي المقارنة المفردة مضللة.",
        "Egypt sits below the midpoint on " + below + " of these " + n + " indicators and above it on " + (n - below) + ". Its weakest positions are teacher load, school internet and adult literacy; its strongest are the completion stages against the countries with recent data. The picture is neither last everywhere nor middle everywhere: the position moves with the indicator, which is why a single comparison misleads.")
  };
 }
});

ana({
 t: ["خارج المدرسة في الثانوي العليا إلى 2035: 26.1% بنفس المعدل، و15% تحتاج ضعف السرعة", "Upper-secondary out-of-school to 2035: 26.1% at the current pace, and 15% needs a faster one"],
 s: ["إسقاط نسبة خارج المدرسة في سن الثانوي العليا بالمعدل المرصود 2014–2024، وحساب عكسي لهدف 15% سنة 2035.",
     "A projection of the upper-secondary-age out-of-school rate at the observed 2014–2024 pace, and the reverse calculation for a 15% target in 2035."],
 inds: ["ROFST.3.CP"],
 run: function () {
  var S = simBlock({ code: "ROFST.3.CP", horizon: 2035, from: 2014, mode: "add", target: 15 });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return {
   html: S.html,
   as: t("المعدل ثابت والانخفاض خطي، والسقف السفلي صفر. الفئة العمرية نفسها مش متوقعة هنا، ولو عدد السكان في السن ده زاد، النسبة ممكن تقف مكانها حتى لو العدد المطلق قل.",
         "The rate is held constant and the decline is linear, with a floor at zero. The size of the age group is not forecast here, and if the population at that age grows, the rate can stand still even if the absolute number falls."),
   cn: t("بمعدل " + sgn(S.shown, 2) + " نقطة في السنة، خارج المدرسة في سن الثانوي العليا ينزل من " + fmt(S.L.v, 1) + "% لـ" + fmt(S.end[1], 1) + "% سنة " + S.hz + "، يعني لسه حوالي واحد من كل أربعة بره المدرسة بعد عشر سنين. الوصول لـ15% سنة " + S.hz + " محتاج " + sgn(S.need, 2) + " نقطة في السنة، أي " + fmt(safeDiv(Math.abs(S.need), Math.abs(S.shown)), 1) + " أضعاف المعدل الحالي — وده اللي بيقوله الحساب، مش اللي بيقوله الواقع.",
        "At " + sgn(S.shown, 2) + " points a year the upper-secondary out-of-school rate falls from " + fmt(S.L.v, 1) + "% to " + fmt(S.end[1], 1) + "% in " + S.hz + ", still about one in four outside school a decade from now. Reaching 15% by " + S.hz + " needs " + sgn(S.need, 2) + " points a year, " + fmt(safeDiv(Math.abs(S.need), Math.abs(S.shown)), 1) + " times the current pace: that is what the arithmetic says, not what reality promises.")
  };
 }
});
