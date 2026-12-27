/* ============================================================================
   Section 7 — بنية المدارس / School infrastructure
   Added December 2026. Six analyses on the two measures of school
   infrastructure: computers for teaching and internet for teaching.
   ========================================================================== */
sec("infra", "بنية المدارس", "School infrastructure");

ana({
 t: ["أجهزة الكمبيوتر في المدارس الابتدائية: من 86.3% لـ78.4% في 14 سنة", "Computers in primary schools: from 86.3% to 78.4% in fourteen years"],
 s: ["نسبة المدارس الابتدائية اللي فيها كمبيوتر لأغراض التعليم، من أول سنة لآخر سنة، وأعلى سنة في السلسلة.",
     "The share of primary schools with computers for teaching, from the first year to the last, and the highest year in the series."],
 inds: ["SCHBSP.1.WCOMPUT"],
 run: function () {
  var g = chg("SCHBSP.1.WCOMPUT", "EGY", 2000, 9999), L = latest("SCHBSP.1.WCOMPUT", "EGY");
  if (!g.ok || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var pk = null;
  years("SCHBSP.1.WCOMPUT", "EGY").forEach(function (y) { var v = val("SCHBSP.1.WCOMPUT", "EGY", y); if (pk === null || v > pk.v) pk = { y: y, v: v }; });
  var per = g.d / g.n, sincePeak = L.v - pk.v;
  return {
   html: figs([
     [t("أول رقم " + g.y0, "First value " + g.y0), fmt(g.a, 1), "%", nd("SCHBSP.1.WCOMPUT")],
     [t("أعلى سنة " + pk.y, "Peak year " + pk.y), fmt(pk.v, 1), "%", t("أعلى قيمة", "highest value")],
     [t("آخر رقم " + L.y, "Latest " + L.y), fmt(L.v, 1), "%", sgn(g.d, 1) + t(" عن " + g.y0, " from " + g.y0)],
     [t("من القمة لآخر رقم", "Peak to latest"), sgn(sincePeak, 1), t("نقطة", "points"), sgn(per, 2) + t(" نقطة/سنة", " points/yr")]
   ]),
   f: "change = " + fmt(L.v, 2) + " − " + fmt(g.a, 2) + " = " + sgn(g.d, 2) + " pp over " + g.n + " years\nper year = " + sgn(g.d, 2) + " / " + g.n + " = " + sgn(per, 2) + " pp\nafter the peak = " + fmt(L.v, 2) + " − " + fmt(pk.v, 2) + " = " + sgn(sincePeak, 2) + " pp",
   as: t("المؤشر بيقيس وجود جهاز في المدرسة، ومش بيقيس عدد الأجهزة لكل تلميذ ولا استخدامها في الحصة. السلسلة فيها 8 سنوات فقط بين 2010 و2024، والسنة الناقصة فراغ مش صفر.",
         "The indicator records whether a school has a computer, not how many per pupil or whether it is used in class. The series holds only 8 years between 2010 and 2024, and a missing year is a gap, not a zero."),
   cn: t("نسبة المدارس الابتدائية اللي فيها كمبيوتر نزلت من " + fmt(g.a, 1) + "% سنة " + g.y0 + " لـ" + fmt(L.v, 1) + "% سنة " + L.y + " (" + sgn(g.d, 1) + " نقطة في " + g.n + " سنة)، بعد ما وصلت " + fmt(pk.v, 1) + "% سنة " + pk.y + ". يعني التغطية مابتتوسعش، بل بتتراجع، في نفس الفترة اللي إتمام الابتدائي وصل فيها السقف: عدد المدارس اللي محتاجة جهاز زاد والتغطية قلت.",
        "The share of primary schools with a computer fell from " + fmt(g.a, 1) + "% in " + g.y0 + " to " + fmt(L.v, 1) + "% in " + L.y + " (" + sgn(g.d, 1) + " points in " + g.n + " years), after reaching " + fmt(pk.v, 1) + "% in " + pk.y + ". Coverage is not expanding but shrinking, over the same years in which primary completion reached its ceiling: the number of schools needing equipment grew while coverage fell.")
  };
 }
});

ana({
 t: ["إنترنت المدارس الابتدائية: من 71.3% سنة 2019 لـ30.4% سنة 2023", "Internet in primary schools: from 71.3% in 2019 to 30.4% in 2023"],
 s: ["المسار الكامل للسلسلة (4 نقاط في 8 سنين)، وحجم الهبوط وسرعته، ووضعها جنب النمو اللي قبلها.",
     "The whole series (four points over eight years), the size and speed of the fall, and its place next to the growth before it."],
 inds: ["SCHBSP.1.WINTERN"],
 run: function () {
  var a = earliest("SCHBSP.1.WINTERN", "EGY", 2016), b = earliest("SCHBSP.1.WINTERN", "EGY", 2019), c = earliest("SCHBSP.1.WINTERN", "EGY", 2023), L = latest("SCHBSP.1.WINTERN", "EGY");
  if (!a || !b || !c || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var up = (b.v - a.v) / (b.y - a.y), down = (c.v - b.v) / (c.y - b.y);
  return {
   html: figs([
     [t("سنة " + a.y, "In " + a.y), fmt(a.v, 1), "%", nd("SCHBSP.1.WINTERN")],
     [t("سنة " + b.y, "In " + b.y), fmt(b.v, 1), "%", sgn(b.v - a.v, 1) + t(" في " + (b.y - a.y) + " سنين", " in " + (b.y - a.y) + " yrs")],
     [t("سنة " + c.y, "In " + c.y), fmt(c.v, 1), "%", sgn(c.v - b.v, 1) + t(" في " + (c.y - b.y) + " سنين", " in " + (c.y - b.y) + " yrs")],
     [t("آخر رقم " + L.y, "Latest " + L.y), fmt(L.v, 1), "%", sgn(L.v - b.v, 1) + t(" عن " + b.y, " from " + b.y)]
   ]),
   f: "rise = (" + fmt(b.v, 2) + " − " + fmt(a.v, 2) + ") / " + (b.y - a.y) + " = " + sgn(up, 2) + " pp a year\nfall = (" + fmt(c.v, 2) + " − " + fmt(b.v, 2) + ") / " + (c.y - b.y) + " = " + sgn(down, 2) + " pp a year\nnet since " + b.y + " = " + fmt(L.v, 2) + " − " + fmt(b.v, 2) + " = " + sgn(L.v - b.v, 2) + " pp",
   as: t("أربع نقط في ثمانية سنين، والهبوط بين 2019 و2023 جاي بعد سنة جائحة. ممكن يكون تغيير في تعريف «إنترنت لأغراض التعليم» أو في تغطية الإبلاغ، وممكن يكون انقطاع حقيقي؛ المعهد مش بينشر السبب، والبرنامج بيعرض الرقم والانقطاع ومابيدّعيش أي تفسير.",
         "Four points over eight years, and the fall between 2019 and 2023 follows a pandemic year. It can be a change in what counts as internet for teaching, a change in reporting coverage, or a real loss; the Institute does not publish the reason, and the app shows the number and the break without claiming an explanation."),
   cn: t("السلسلة بتطلع من " + fmt(a.v, 1) + "% سنة " + a.y + " لـ" + fmt(b.v, 1) + "% سنة " + b.y + " (" + sgn(up, 2) + " نقطة/سنة)، وبعدها بتنزل لـ" + fmt(c.v, 1) + "% سنة " + c.y + " (" + sgn(down, 2) + " نقطة/سنة)، وآخر رقم " + fmt(L.v, 1) + "% سنة " + L.y + ". الهبوط " + fmt(Math.abs(c.v - b.v), 1) + " نقطة في " + (c.y - b.y) + " سنين هو أكبر حركة في أي مؤشر بنية تحتية في اللقطة، وأول حاجة تتطلب مراجعة المصدر قبل أي استخدام.",
        "The series rises from " + fmt(a.v, 1) + "% in " + a.y + " to " + fmt(b.v, 1) + "% in " + b.y + " (" + sgn(up, 2) + " points a year), then falls to " + fmt(c.v, 1) + "% in " + c.y + " (" + sgn(down, 2) + " points a year), with the latest at " + fmt(L.v, 1) + "% in " + L.y + ". The " + fmt(Math.abs(c.v - b.v), 1) + "-point fall over " + (c.y - b.y) + " years is the largest move in any infrastructure indicator here, and the first thing to check against the source before using it.")
  };
 }
});

ana({
 t: ["كمبيوتر 78.4% وإنترنت 32.5%: فجوة 45.9 نقطة في نفس المدارس", "Computers 78.4% and internet 32.5%: a 45.9-point gap in the same schools"],
 s: ["الفرق بين نسبة المدارس اللي فيها جهاز ونسبة اللي فيها إنترنت، في آخر سنة وبداية السلسلة.",
     "The gap between the share of schools with a computer and the share with internet, in the latest year and at the start of the series."],
 inds: ["SCHBSP.1.WCOMPUT", "SCHBSP.1.WINTERN"],
 run: function () {
  var c = latest("SCHBSP.1.WCOMPUT", "EGY"), i = latest("SCHBSP.1.WINTERN", "EGY");
  var c0 = earliest("SCHBSP.1.WCOMPUT", "EGY", 2016), i0 = earliest("SCHBSP.1.WINTERN", "EGY", 2016);
  if (!c || !i || !c0 || !i0) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gap = c.v - i.v, gap0 = c0.v - i0.v, wide = gap - gap0;
  return {
   html: figs([
     [t("فيها كمبيوتر " + c.y, "With a computer " + c.y), fmt(c.v, 1), "%", nd("SCHBSP.1.WCOMPUT")],
     [t("فيها إنترنت " + i.y, "With internet " + i.y), fmt(i.v, 1), "%", nd("SCHBSP.1.WINTERN")],
     [t("الفجوة " + c.y, "Gap " + c.y), pp(gap), "", t("في نفس المدارس", "in the same schools")],
     [t("الفجوة " + c0.y, "Gap " + c0.y), pp(gap0), "", sgn(wide, 1) + t(" نقطة اتسعت", " points wider")]
   ]),
   f: "gap(" + c.y + ") = " + fmt(c.v, 2) + " − " + fmt(i.v, 2) + " = " + fmt(gap, 2) + " pp\ngap(" + c0.y + ") = " + fmt(c0.v, 2) + " − " + fmt(i0.v, 2) + " = " + fmt(gap0, 2) + " pp\nwidening = " + fmt(gap, 2) + " − " + fmt(gap0, 2) + " = " + fmt(wide, 2) + " pp",
   as: t("المؤشرين من نفس السنة هنا (" + c.y + ")، والاتنين بيقيسوا وجود الوسيلة في المدرسة مش جودتها ولا سرعتها. الفجوة بتقول إن الجهاز موجود في مدارس مفيش فيها اتصال.",
         "Both indicators are for the same year here (" + c.y + "), and each records whether the school has the facility, not its quality or speed. The gap says the device exists in schools where there is no connection."),
   cn: t("سنة " + c.y + " كان " + fmt(c.v, 1) + "% من المدارس الابتدائية فيها كمبيوتر و" + fmt(i.v, 1) + "% فيها إنترنت، أي فجوة " + pp(gap) + "، واتسعت " + pp(wide) + " عن سنة " + c0.y + ". يعني الجهاز وصل لمدارس أكتر من اللي وصله الاتصال: الاستثمار في الأجهزة مش مقابله استثمار في الشبكة، والجهاز من غير اتصال مش بيوصّل محتوى رقمي.",
        "In " + c.y + " " + fmt(c.v, 1) + "% of primary schools had a computer and " + fmt(i.v, 1) + "% had internet, a gap of " + pp(gap) + ", wider by " + pp(wide) + " than in " + c0.y + ". The device reached more schools than the connection did: hardware investment is not matched by network investment, and a computer without a connection delivers no digital content.")
  };
 }
});

ana({
 t: ["الابتدائي مقابل الثانوي في أجهزة الكمبيوتر: 78.4% مقابل 81.3%", "Primary against secondary on computers: 78.4% against 81.3%"],
 s: ["الفرق بين المرحلتين في آخر سنة وفي أول سنة، وهل الفرق بيتسع ولا بيضيق.",
     "The difference between the two stages in the latest year and in the first year, and whether it is widening or narrowing."],
 inds: ["SCHBSP.1.WCOMPUT", "SCHBSP.2T3.WCOMPUT"],
 run: function () {
  var p = latest("SCHBSP.1.WCOMPUT", "EGY"), s = latest("SCHBSP.2T3.WCOMPUT", "EGY");
  var p0 = earliest("SCHBSP.1.WCOMPUT", "EGY", 2010), s0 = earliest("SCHBSP.2T3.WCOMPUT", "EGY", 2010);
  if (!p || !s || !p0 || !s0) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gap = s.v - p.v, gap0 = s0.v - p0.v;
  return {
   html: figs([
     [t("الابتدائي " + p.y, "Primary " + p.y), fmt(p.v, 1), "%", nd("SCHBSP.1.WCOMPUT")],
     [t("الثانوي " + s.y, "Secondary " + s.y), fmt(s.v, 1), "%", nd("SCHBSP.2T3.WCOMPUT")],
     [t("الفرق " + p.y, "Gap " + p.y), pp(gap), "", t("لصالح الثانوي", "in favour of secondary")],
     [t("الفرق " + p0.y, "Gap " + p0.y), pp(gap0), "", sgn(gap - gap0, 1) + t(" نقطة تغير", " points changed")]
   ]),
   f: "gap(" + p.y + ") = " + fmt(s.v, 2) + " − " + fmt(p.v, 2) + " = " + fmt(gap, 2) + " pp\ngap(" + p0.y + ") = " + fmt(s0.v, 2) + " − " + fmt(p0.v, 2) + " = " + fmt(gap0, 2) + " pp",
   as: t("المؤشرين لسنتين مختلفتين إذا اختلفت آخر سنة، وكل واحد بيقيس وجود الجهاز مش عدده. الفرق بين المرحلتين متوقع لأن الثانوي مدارس أقل وطلبة أقل، فالمقارنة بتقول الاتساع مش مستوى التجهيز لكل تلميذ.",
         "The two indicators come from different latest years where those differ, and each records the presence of the device, not its number. A difference between the stages is expected because secondary has fewer schools and pupils, so the comparison describes coverage, not equipment per pupil."),
   cn: t("سنة " + p.y + " الثانوي متقدم على الابتدائي بـ" + pp(gap) + " بس، بعد ما كان الفرق " + pp(gap0) + " سنة " + p0.y + ". الفجوة بين المرحلتين بتضيق، لكن الاتنين نزلوا: الابتدائي " + sgn(p.v - p0.v, 1) + " نقطة والثانوي " + sgn(s.v - s0.v, 1) + " نقطة. التقارب حصل بالهبوط مش بالطلوع.",
        "In " + p.y + " secondary leads primary by only " + pp(gap) + ", against " + pp(gap0) + " in " + p0.y + ". The gap between the stages is narrowing, but both fell: primary by " + sgn(p.v - p0.v, 1) + " points and secondary by " + sgn(s.v - s0.v, 1) + ". The convergence happened by falling, not by rising.")
  };
 }
});

ana({
 t: ["إنترنت المدارس: مصر الثامنة من تسع دول، وأقل من فلسطين ولبنان وتونس", "School internet: Egypt eighth of nine countries, behind Palestine, Lebanon and Tunisia"],
 s: ["آخر رقم لكل دولة في نسبة المدارس الابتدائية اللي فيها إنترنت، وموقع مصر بينهم، والفرق عن كل دولة.",
     "Each country's latest share of primary schools with internet, Egypt's place among them, and the gap to each."],
 inds: ["SCHBSP.1.WINTERN"],
 run: function () {
  var L = latest("SCHBSP.1.WINTERN", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var r = rankOf("SCHBSP.1.WINTERN", "EGY"), n = rankAt("SCHBSP.1.WINTERN").length, top = bestOf("SCHBSP.1.WINTERN");
  var rows = rankAt("SCHBSP.1.WINTERN").map(function (x) {
    return [String(x.rank), esc(cname(x.cty)) + (x.cty === "EGY" ? " ◀" : ""), { html: fmt(x.v, 1), cls: "num" }, { html: String(x.y), cls: "num" }, { html: sgn(x.v - L.v, 1), cls: "num" }];
  });
  return {
   html: figs([
     [t("مصر " + L.y, "Egypt " + L.y), fmt(L.v, 1), "%", t("المرتبة ", "rank ") + (r ? r.rank + " / " + n : "—")],
     [t("أعلى دولة", "Top country"), top ? fmt(top.v, 1) : "—", "%", top ? esc(cname(top.cty)) + " " + top.y : "—"],
     [t("الفرق عن الأعلى", "Gap to the top"), top ? sgn(top.v - L.v, 1) : "—", t("نقطة مئوية", "percentage points"), top ? "×" + fmt(safeDiv(top.v, L.v), 1) : "—"],
     [t("دول فوق مصر", "Countries above Egypt"), r ? String(r.rank - 1) : "—", t("دولة", "countries"), t("من " + n, "of " + n)]
   ]) + tbl([t("المرتبة", "Rank"), t("الدولة", "Country"), t("النسبة", "Share"), t("السنة", "Year"), t("الفرق عن مصر", "Gap to Egypt")], rows),
   f: "gap(country) = value(country) − value(EGY) = " + fmt(top ? top.v : null, 2) + " − " + fmt(L.v, 2) + " = " + fmt(top ? top.v - L.v : null, 2) + " pp for the top country",
   as: t("كل دولة بآخر سنة عندها، والسنين مختلفة (مصر " + L.y + " والأردن 2022 وتركيا والسعودية 2025). المؤشر بيقيس وجود الإنترنت لأغراض التعليم في المدرسة، ومش بيقيس سرعة الاتصال ولا استخدامه.",
         "Each country at its own latest year, and the years differ (Egypt " + L.y + ", Jordan 2022, Türkiye and Saudi Arabia 2025). The indicator records whether the school has internet for teaching, not the speed or the use."),
   cn: t("مصر " + (r ? r.rank + " من " + n : "—") + " في نسبة المدارس الابتدائية اللي فيها إنترنت بـ" + fmt(L.v, 1) + "% سنة " + L.y + (top ? "، و" + fmt(top.v - L.v, 1) + " نقطة تحت " + cname(top.cty) : "") + ". اللي فوقها مش دول أغنى بس: فلسطين ولبنان وتونس والمغرب كلهم فوقها، وده بيقول إن المشكلة في التغطية المحلية مش في مستوى الدخل.",
        "Egypt ranks " + (r ? r.rank + " of " + n : "—") + " on the share of primary schools with internet at " + fmt(L.v, 1) + "% in " + L.y + (top ? ", " + fmt(top.v - L.v, 1) + " points below " + cname(top.cty) : "") + ". The countries above it are not only the richer ones: Palestine, Lebanon, Tunisia and Morocco are all ahead, which points to domestic coverage rather than income level.")
  };
 }
});

ana({
 t: ["لو إنترنت المدارس رجع بمعدل 2016–2019: 80% سنة 2030", "If school internet returns at its 2016–2019 rate: 80% in 2030"],
 s: ["إسقاط تغطية الإنترنت بالمعدل اللي اتحقق قبل الهبوط، وحساب عكسي: إيه المطلوب للوصول لـ80% سنة 2030.",
     "A projection of internet coverage at the rate achieved before the fall, and the reverse calculation: what reaches 80% in 2030."],
 inds: ["SCHBSP.1.WINTERN"],
 run: function () {
  var up = chg("SCHBSP.1.WINTERN", "EGY", 2016, 2019);
  if (!up.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var rate = (up.b - up.a) / up.n;
  var S = simBlock({ code: "SCHBSP.1.WINTERN", horizon: 2030, mode: "add", rate: rate, cap: 100, target: 80 });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return {
   html: S.html,
   as: t("المعدل المستخدم هو " + fmt(rate, 2) + " نقطة في السنة، وهو أسرع معدل مسجل في السلسلة (2016–2019)، ومش معدل العشر سنين. الافتراض إن البنية التحتية بتتوسع بنفس السرعة، وده افتراض قوي مش استنتاج من البيانات.",
         "The rate used is " + fmt(rate, 2) + " points a year, the fastest recorded in the series (2016–2019), not the ten-year average. The assumption is that infrastructure expands at that speed, which is a strong assumption and not a reading of the data."),
   cn: t("لو الإنترنت رجع يتوسع بسرعة " + fmt(rate, 2) + " نقطة في السنة من " + fmt(S.L.v, 1) + "% سنة " + S.L.y + "، يوصل " + fmt(S.end[1], 1) + "% سنة " + S.hz + ". الوصول لـ80% سنة " + S.hz + " محتاج " + fmt(S.need, 2) + " نقطة في السنة، أي " + fmt(safeDiv(S.need, rate), 2) + " من أسرع معدل مسجل. يعني الرجوع لمستوى 2019 مش بيتطلب جهد عادي، بيتطلب تكرار أسرع ثلاث سنين في السلسلة كلها.",
        "If internet expansion resumes at " + fmt(rate, 2) + " points a year from " + fmt(S.L.v, 1) + "% in " + S.L.y + ", it reaches " + fmt(S.end[1], 1) + "% in " + S.hz + ". Reaching 80% by " + S.hz + " needs " + fmt(S.need, 2) + " points a year, " + fmt(safeDiv(S.need, rate), 2) + " times the fastest recorded rate. Getting back to the 2019 level is not a routine effort; it means repeating the fastest three years in the whole series.")
  };
 }
});
