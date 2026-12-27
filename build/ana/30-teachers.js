/* ============================================================================
   Section 3 — المعلمون والفصول / Teachers and classrooms
   ========================================================================== */
sec("teachers", "المعلمون والفصول", "Teachers and classrooms");

ana({
 t: ["نسبة التلاميذ إلى المعلمين في الابتدائي", "The primary pupil-teacher ratio"],
 s: ["عدد التلاميذ المسجلين مقسوماً على عدد المعلمين في الابتدائي، والاتجاه منذ 2000.", "Enrolled pupils divided by teachers in primary education, and the change since 2000."],
 inds: ["PTRHC.1"],
 per: ["زي ما تحسب كام تلميذ على كل مدرّس في المدرسة: بيقول الحِمل، ومش بيقول حجم الفصل.",
       "Like counting how many pupils each teacher carries in a school: it gives the load, not the class size."],
 run: function () {
  var L = latest("PTRHC.1", "EGY"), g = chg("PTRHC.1", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), t("تلميذ لكل معلم", "pupils per teacher"), t("سنة ", "year ") + L.y],
     [t("أول قيمة بعد 2000", "First value after 2000"), g.ok ? fmt(g.a, 1) : "—", t("تلميذ لكل معلم", "pupils per teacher"), g.ok ? t("سنة ", "year ") + g.y0 : "—"],
     [t("التغير", "Change"), g.ok ? sgn(g.d, 1) : "—", t("تلميذ لكل معلم", "pupils per teacher"), g.ok ? g.n + t(" سنة", " years") : "—"]
   ]),
   f: "PTR(t) = pupils enrolled in primary in year t / teachers in primary in year t",
   as: t("الرقم بيقسم كل التلاميذ على كل المعلمين، ومش بيقول إذا كان المعلم متفرغ أو بيدرّس مادتين أو أكتر، ولا توزيعه على المدارس.",
         "The ratio divides all pupils by all teachers; it does not say whether teachers are full-time or teach several subjects, nor how they are spread across schools."),
   cn: t("النسبة " + fmt(L.v, 1) + " تلميذ لكل معلم سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " عن " + g.y0 : "") +
        ". " + (g.ok && g.d > 0 ? t("زيادة النسبة معناها إن عدد التلاميذ كبر أسرع من عدد المعلمين، وده بيقلل الوقت اللي بياخده كل تلميذ.",
                                    "A rising ratio means pupils grew faster than teachers, which reduces the time each pupil gets.")
                              : t("انخفاض النسبة معناه إن التعيينات سبقت نمو التلاميذ.", "A falling ratio means hiring outpaced pupil growth.")) , "The ratio is " + fmt(L.v, 1) + " pupils per teacher in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " from " + g.y0 : "") + ". " + (g.ok && g.d > 0 ? "A rising ratio means pupils grew faster than teachers, which reduces the time each pupil gets." : "A falling ratio means hiring outpaced pupil growth.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["نسبة التلاميذ إلى المعلمين في الثانوي", "The secondary pupil-teacher ratio"],
 s: ["نفس الحساب للمرحلة الثانوية، والفرق عن الابتدائي داخل مصر.", "The same calculation for secondary, and the difference from primary inside Egypt."],
 inds: ["PTRHC.2T3", "PTRHC.1"],
 per: ["زي ما تقارن حِمل مدرّس الابتدائي بمدرّس الثانوي في نفس البلد: الفرق بيقول فين الضغط.",
       "Like comparing the load of a primary teacher with a secondary teacher in the same country: the gap says where the pressure is."],
 run: function () {
  var s = latest("PTRHC.2T3", "EGY"), p = latest("PTRHC.1", "EGY");
  if (!s) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var g = chg("PTRHC.2T3", "EGY", 2000, 9999);
  return {
   html: figs([
     [t("الثانوي", "Secondary"), fmt(s.v, 1), t("تلميذ لكل معلم", "pupils per teacher"), t("سنة ", "year ") + s.y],
     [t("الابتدائي", "Primary"), p ? fmt(p.v, 1) : "—", t("تلميذ لكل معلم", "pupils per teacher"), p ? t("سنة ", "year ") + p.y : "—"],
     [t("الفرق", "Difference"), p ? sgn(s.v - p.v, 1) : "—", "", p ? t("ثانوي − ابتدائي", "secondary − primary") : "—"]
   ]),
   f: "PTR(t) = pupils enrolled at the level / teachers at the level",
   as: t("نفس افتراض الابتدائي، مع فرق إن معلمي الثانوي بيدرّسوا مواد متخصصة، فالنسبة الأقل مش بالضرورة حِمل أقل.",
         "Same assumption as primary, with one difference: secondary teachers are subject specialists, so a lower ratio does not necessarily mean a lighter load."),
   cn: t("نسبة الثانوي " + fmt(s.v, 1) + (p ? " مقابل " + fmt(p.v, 1) + " في الابتدائي" : "") + ". " +
        (p && s.v < p.v ? t("الثانوي أقل حِملاً بحسب الرقم، لكن المعلم المتخصص بيدرّس لعدد فصول أكبر غالباً.",
                            "Secondary looks lighter by the number, but a subject specialist usually teaches more classes.")
                        : t("الثانوي أعلى حِملاً، وده بيأثر على وقت التصحيح والمتابعة الفردية.",
                           "Secondary carries the heavier load, which affects marking time and individual follow-up.")) , "Secondary stands at " + fmt(s.v, 1) + (p ? " against " + fmt(p.v, 1) + " in primary" : "") + ". " + (p && s.v < p.v ? "Secondary looks lighter by the number, but a subject specialist usually teaches more classes." : "Secondary carries the heavier load, which affects marking time and individual follow-up.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["ترتيب مصر في حِمل المعلم — الابتدائي", "Egypt's rank on the primary teacher load"],
 s: ["المرتبة بين الدول العشر، والمرتبة 1 = أقل نسبة تلاميذ لكل معلم (أخف حِمل).", "The rank among the ten countries, where 1 = fewest pupils per teacher (lightest load)."],
 inds: ["PTRHC.1"],
 per: ["زي ترتيب في توزيع الشغل: الرقم الصغير معناه شغل أقل على كل فرد.",
       "Like ranking a workload: the smaller number means less work per person."],
 run: function () {
  var rows = rankAt("PTRHC.1", 9999, "asc");
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  return {
   html: countryTable("PTRHC.1"),
   as: t("الترتيب على آخر سنة لكل دولة. النسبة بتتأثر بتعريف «معلم» في كل بلد: بعض البلدان بتعد المعلم غير المتفرغ كمعلم كامل.",
         "The rank uses each country's latest year. The ratio is sensitive to how each country defines a teacher: some count part-time teachers as full."),
   cn: (eg ? t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بنسبة " + fmt(eg.v, 1) + " تلميذ لكل معلم (" + eg.y + "). الأخف هي " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + ".",
              "Egypt ranks " + eg.rank + " of " + rows.length + " with " + fmt(eg.v, 1) + " pupils per teacher (" + eg.y + "). The lightest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + ".")
        : t("مفيش رقم لمصر.", "No value for Egypt.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["مين قلّل حِمل المعلم أسرع منذ 2010", "Who cut the teacher load fastest since 2010"],
 s: ["التغير في نسبة التلاميذ للمعلمين من أول سنة بعد 2010 لآخر سنة، لكل دولة (السالب = تحسن).", "The change in the pupil-teacher ratio from the first year after 2010 to the latest year for each country (negative = improvement)."],
 inds: ["PTRHC.1"],
 per: ["زي ما تتابع وزن حد على ميزان: النزول معناه تحسن، والصعود معناه زيادة حمل.",
       "Like following someone's weight on a scale: down is improvement, up is added load."],
 run: function () {
  var rows = [];
  CTC.forEach(function (c) { var g = chg("PTRHC.1", c, 2010, 9999); if (g.ok && g.n >= 2) rows.push({ c: c, g: g }); });
  if (!rows.length) return { html: note(t("مفيش بيانات كافية.", "Not enough data.")) };
  rows.sort(function (a, b) { return a.g.d - b.g.d; });
  var eg = null;
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; });
  return {
   html: tbl([t("الدولة", "Country"), t("من", "From"), t("إلى", "To"), t("التغير", "Change")],
     rows.map(function (r) {
       return ["<b>" + esc(cname(r.c)) + "</b>", fmt(r.g.a, 1) + " (" + r.g.y0 + ")", fmt(r.g.b, 1) + " (" + r.g.y1 + ")", sgn(r.g.d, 1)];
     })),
   f: "change = PTR(last year) − PTR(first year ≥ 2010)",
   as: t("الفترات مختلفة من دولة لدولة. التغير ممكن يكون بسبب تعيينات، أو تغير في عدد التلاميذ، أو تغير في طريقة عدّ المعلمين.",
         "Spans differ by country. A change can come from hiring, from a shift in pupil numbers, or from a change in how teachers are counted."),
   cn: (eg ? t("مصر " + dirWord(eg.g.d) + " " + fmt(Math.abs(eg.g.d), 1) + " تلميذ لكل معلم بين " + eg.g.y0 + " و" + eg.g.y1 + "، والمرتبة " + (rows.indexOf(eg) + 1) + " من " + rows.length + " في التحسن.",
              "Egypt's ratio " + (eg.g.d >= 0 ? "rose " : "fell ") + fmt(Math.abs(eg.g.d), 1) + " pupils per teacher between " + eg.g.y0 + " and " + eg.g.y1 + ", rank " + (rows.indexOf(eg) + 1) + " of " + rows.length + " on improvement.")
        : t("مفيش رقمين لمصر.", "Egypt has no two values.")) +
        " " + t("أسرع تحسن: " + cname(rows[0].c) + " (" + sgn(rows[0].g.d, 1) + ").", "Fastest improvement: " + cname(rows[0].c) + " (" + sgn(rows[0].g.d, 1) + ").") + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["معلمو الابتدائي الحاصلون على الحد الأدنى من المؤهل المهني", "Primary teachers with the minimum professional qualification"],
 s: ["نسبة المعلمين اللي عندهم إعداد المعلم اللي القانون الوطني بيطلبه.", "The share of teachers holding the teacher-training qualification national law requires."],
 inds: ["TRTP.1"],
 per: ["زي ما تسأل: كام مدرّس في المدرسة اتدرس أصول التدريس فعلاً؟ مش كام واحد عنده شهادة جامعية بس.",
       "Like asking how many teachers in a school actually studied how to teach, not just how many hold a degree."],
 run: function () {
  var L = latest("TRTP.1", "EGY"), g = chg("TRTP.1", "EGY", 2010, 9999), m = peerMedian("TRTP.1");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("وسيط النظراء", "Peer median"), fmt(m, 1), "%", t("آخر سنة لكل دولة", "each country's latest year")],
     [t("التغير بعد 2010", "Change after 2010"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"]
   ]),
   f: "qualified(t) = teachers with the national minimum professional qualification / all teachers × 100",
   as: t("التعريف جاي من القانون الوطني لكل بلد، فالمقارنة بين الدول بتقارن معايير مختلفة. الغياب في بعض الدول معناه إنها مش بتبلّغ المؤشر.",
         "The definition comes from each country's own law, so cross-country comparison compares different standards. Absence means the country does not report the indicator."),
   cn: t("نسبة المعلمين المؤهلين مهنياً " + fmt(L.v, 1) + "% سنة " + L.y + (m !== null ? "، مقابل وسيط نظراء " + fmt(m, 1) + "%" : "") +
        ". النسبة دي بتقول إذا كان نقص التأهيل جزء من المشكلة ولا لأ — لكنها مش بتقيس جودة التدريس الفعلي.",
        "The share of professionally qualified teachers is " + fmt(L.v, 1) + "% in " + L.y + (m !== null ? ", against a peer median of " + fmt(m, 1) + "%" : "") +
        ". This says whether a qualification gap is part of the problem; it does not measure teaching quality in practice.")
  };
 }
});

ana({
 t: ["معلمو الابتدائي الحاصلون على الحد الأدنى من المؤهل الأكاديمي", "Primary teachers with the minimum academic qualification"],
 s: ["نسبة المعلمين اللي عندهم الشهادة الدراسية اللي القانون بيطلبها، والفرق عن المؤهل المهني.", "The share holding the academic qualification the law requires, and the difference from the professional one."],
 inds: ["QUTPIS6.1", "TRTP.1"],
 per: ["زي ما تفرق بين شهادة الجامعة وشهادة التدريس: واحد ممكن يكون متخصص رياضيات ومش متدرب على التدريس.",
       "Like the difference between a university degree and a teaching certificate: someone can be a maths graduate without training to teach."],
 run: function () {
  var L = latest("QUTPIS6.1", "EGY"), p = latest("TRTP.1", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rows = [];
  years("QUTPIS6.1", "EGY").forEach(function (y) { rows.push([String(y), fmt(val("QUTPIS6.1", "EGY", y), 1)]); });
  return {
   html: figs([
     [t("المؤهل الأكاديمي", "Academic qualification"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("المؤهل المهني", "Professional qualification"), p ? fmt(p.v, 1) : "—", "%", p ? t("سنة ", "year ") + p.y : "—"],
     [t("الفرق", "Difference"), p ? sgn(p.v - L.v, 1) : "—", t("نقطة مئوية", "percentage points"), t("مهني − أكاديمي", "professional − academic")]
   ]) + tbl([t("السنة", "Year"), t("المؤهل الأكاديمي %", "Academic qualification %")], rows),
   f: "qualified(t) = teachers with the national minimum academic qualification / all teachers × 100",
   as: t("نقطة 2024 لمصر منشورة كصفر مع MAGNITUDE=NIL، والصفر مش ممكن يكون قياس حقيقي بعد 63% في 2022، فاتستبعدت واتكتبت بالاسم في صفحة المصادر.",
         "Egypt's 2024 point is published as zero with MAGNITUDE=NIL, and a zero cannot be a real measurement after 63% in 2022, so it was excluded and named on the sources screen."),
   cn: t("المؤهل الأكاديمي " + fmt(L.v, 1) + "% سنة " + L.y + (p ? "، مقابل " + fmt(p.v, 1) + "% للمؤهل المهني" : "") +
        ". الفرق بين المؤهلين بيقول إذا كانت المشكلة في الشهادة الدراسية ولا في التدريب التربوي.",
        "The academic qualification rate is " + fmt(L.v, 1) + "% in " + L.y + (p ? ", against " + fmt(p.v, 1) + "% for the professional one" : "") +
        ". The gap between the two says whether the problem is the degree or the teacher training.")
  };
 }
});

ana({
 t: ["حِمل المعلم مقابل إتمام الثانوي: هل مرتبطين؟", "Teacher load against upper-secondary completion: are they related?"],
 s: ["ارتباط بين نسبة التلاميذ للمعلمين وإتمام الثانوي عبر الدول العشر.", "The correlation between the pupil-teacher ratio and upper-secondary completion across the ten countries."],
 inds: ["PTRHC.1", "CR.3"],
 per: ["زي ما تلاحظ إن الفصول المزدحمة نتايجها أقل: الملاحظة بتتكرر، لكنها مش دليل إن الزحام هو السبب الوحيد.",
       "Like noticing that crowded classrooms score lower: the pattern repeats, but it is not proof that crowding is the only cause."],
 run: function () {
  var pr = pairAt("PTRHC.1", "CR.3");
  if (pr.length < 3) return { html: note(t("نقاط قليلة جداً.", "Too few points.")) };
  var r = pearson(pr.map(function (x) { return [x.a, x.b]; }));
  return {
   html: tbl([t("الدولة", "Country"), t("تلاميذ/معلم", "Pupils/teacher"), t("إتمام الثانوي", "Upper sec. completion")],
     pr.map(function (x) { return ["<b>" + esc(cname(x.cty)) + "</b>", fmt(x.a, 1) + " (" + x.ya + ")", fmt(x.b, 1) + " (" + x.yb + ")"]; })) +
     figs([[t("معامل ارتباط بيرسون", "Pearson correlation"), fmt(r, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]]),
   f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)",
   as: t("الارتباط على 10 دول بسنوات مختلفة. الارتباط السالب المتوقع معناه إن النسبة الأعلى بترتبط بإتمام أقل، لكن كفاية دولة واحدة شاذة بتغيّر الرقم.",
         "The correlation uses ten countries at different years. The expected negative sign means a higher ratio goes with lower completion, but one outlier moves the number."),
   cn: t("المعامل " + fmt(r, 2) + ". " +
        (r < -0.4 ? t("العلاقة سالبة بوضوح: حِمل أعلى بيرتبط بإتمام أقل. وصف للصورة، مش إثبات سبب.",
                      "The relation is clearly negative: a heavier load goes with lower completion. A description, not proof of cause.")
                  : t("العلاقة مش قوية في المجموعة دي، فحِمل المعلم لوحده مش بيفسر الفروق في الإتمام.",
                     "The relation is not strong in this group, so teacher load alone does not explain the completion differences.")) +
        " عدد النقاط " + pr.length + "." , "The coefficient is " + fmt(r, 2) + ". " + (r < -0.4 ? "The relation is clearly negative: a heavier load goes with lower completion. A description, not proof of cause." : "The relation is not strong in this group, so teacher load alone does not explain the completion differences.") + " Only " + pr.length + " points are available.") + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["لو حِمل المعلم استمر بنفس المعدل حتى 2035", "If the teacher load keeps its current pace to 2035"],
 s: ["إسقاط حسابي لنسبة التلاميذ للمعلمين في مصر من آخر رقم، بالمعدل التاريخي نفسه.", "An arithmetic projection of Egypt's pupil-teacher ratio from the latest value, at its own historical rate."],
 inds: ["PTRHC.1"],
 per: ["زي ما تقول: لو عدد التلاميذ كبر بنفس سرعة عدد المعلمين اللي فاتت، النسبة هتوصل كام؟ ده حساب مش تنبؤ.",
       "Like asking: if pupils grow at the same pace as teachers did, where does the ratio land? Arithmetic, not a forecast."],
 run: function () {
  var L = latest("PTRHC.1", "EGY"), hr = histRate("PTRHC.1", "EGY");
  if (!L || !hr) return { html: note(t("مفيش معدل تاريخي كافي.", "No sufficient historical rate.")) };
  var pr = project("PTRHC.1", "EGY", 2035, hr.r);
  var end = pr.pts[pr.pts.length - 1];
  return {
   html: figs([
     [t("آخر قيمة مقاسة", "Latest measured"), fmt(L.v, 1), t("تلميذ/معلم", "pupils/teacher"), t("سنة ", "year ") + L.y],
     [t("المعدل التاريخي", "Historical rate"), (hr.r * 100).toFixed(2) + "%", t("في السنة", "per year"), t("من " + hr.c.y0 + " لـ" + hr.c.y1, hr.c.y0 + " to " + hr.c.y1)],
     [t("إسقاط 2035", "Projection 2035"), fmt(end[1], 1), t("تلميذ/معلم", "pupils/teacher"), t("حساب", "arithmetic")]
   ]),
   f: "PTR(t) = PTR(" + L.y + ") × (1 + r)^(t − " + L.y + ")\nr = " + (hr.r * 100).toFixed(3) + "% per year",
   as: t("المعدل ثابت، ومفيش تغيير في سياسة التعيين ولا في عدد المواليد. أي تغيير في الاتنين بيغيّر النتيجة.",
         "The rate is held constant, and hiring policy and births do not change. Any change in either changes the result."),
   cn: t("لو استمر نفس المعدل، النسبة تبقى " + fmt(end[1], 1) + " سنة 2035. " +
        (end[1] > L.v ? t("ده معناه تدهور في الحِمل، وبيحتاج تعيينات أسرع من نمو التلاميذ.", "That is a worsening load, and would need hiring faster than pupil growth.")
                      : t("ده معناه تحسن تدريجي في الحِمل بنفس وتيرة الفترة الماضية.", "That is gradual improvement at the pace of the recent past.")) , "At the same rate the ratio reaches " + fmt(end[1], 1) + " in 2035. " + (end[1] > L.v ? "That is a worsening load, and would need hiring faster than pupil growth." : "That is gradual improvement at the pace of the recent past.")) + t(" المصدر: ", " Source: ") + pub() + "." + t(" الإسقاط حساب البرنامج.", " The projection is the app's arithmetic.")
  };
 }
});

ana({
 t: ["فجوة التغطية في مؤشرات المعلمين", "The coverage gap in teacher indicators"],
 s: ["كام سنة فيها رقم فعلي لكل مؤشر من مؤشرات المعلمين، لمصر — لأن قوة الاستنتاج بتعتمد على طول السلسلة.", "How many years carry a real value for each teacher indicator, for Egypt: the strength of a conclusion depends on the length of the series."],
 inds: ["PTRHC.1", "PTRHC.2T3", "TRTP.1", "QUTPIS6.1"],
 per: ["زي ما تحكم على اتجاه من ثلاث نقط بدل ثلاثين: عدد النقط هو اللي بيحدد ثقة الاستنتاج.",
       "Like judging a trend from three points instead of thirty: the number of points decides how much you can trust the reading."],
 run: function () {
  var rows = [["PTRHC.1", t("تلاميذ/معلم ابتدائي", "Pupils/teacher, primary")],
              ["PTRHC.2T3", t("تلاميذ/معلم ثانوي", "Pupils/teacher, secondary")],
              ["TRTP.1", t("مؤهل مهني", "Professional qualification")],
              ["QUTPIS6.1", t("مؤهل أكاديمي", "Academic qualification")]].map(function (p) {
    var c = coverage(p[0], "EGY");
    return [p[1], c.y0 === null ? "—" : String(c.y0), c.y1 === null ? "—" : String(c.y1), String(c.n), String(c.missing.length)];
  });
  return {
   html: tbl([t("المؤشر", "Indicator"), t("أول سنة", "First"), t("آخر سنة", "Last"), t("سنوات فيها رقم", "Years with a value"), t("سنوات ناقصة", "Missing")], rows),
   as: t("«سنوات ناقصة» هي الفجوات بين أول وآخر سنة منشورة، ومش بتشمل السنين اللي قبل أول رقم.",
         "“Missing” counts the gaps between the first and last published year, not the years before the first one."),
   cn: t("مؤشرات التلاميذ لكل معلم طويلة (40+ سنة)، ومؤشرات المؤهلات قصيرة (7–10 سنوات). أي حديث عن «اتجاه التأهيل» أضعف من حديث عن «اتجاه الحِمل».",
        "The pupil-teacher series are long (40+ years) and the qualification series short (7–10 years). Any statement about a qualification trend is weaker than one about the load trend.")
  };
 }
});

ana({
 t: ["مقارنة بين مرحلتين: هل الثانوي أخف حِملاً في كل الدول؟", "Two stages compared: is secondary lighter everywhere?"],
 s: ["نسبة التلاميذ للمعلمين في الابتدائي مقابل الثانوي لكل دولة، بآخر سنة لكل مرحلة.", "The pupil-teacher ratio in primary against secondary for every country, at each stage's latest year."],
 inds: ["PTRHC.1", "PTRHC.2T3"],
 per: ["زي ما تقارن حجم الفصول في مدرستين مختلفتين لنفس الطالب: الصورة مش واحدة في كل بلد.",
       "Like comparing class sizes in two different schools for the same pupil: the picture is not the same in every country."],
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
    var p = latest("PTRHC.1", c), s = latest("PTRHC.2T3", c);
    if (p && s) rows.push([esc(cname(c)), fmt(p.v, 1) + " (" + p.y + ")", fmt(s.v, 1) + " (" + s.y + ")", sgn(s.v - p.v, 1)]);
  });
  if (!rows.length) return { html: note(t("مفيش بيانات.", "No data.")) };
  return {
   html: tbl([t("الدولة", "Country"), t("ابتدائي", "Primary"), t("ثانوي", "Secondary"), t("الفرق", "Difference")], rows),
   f: "difference = PTR(secondary) − PTR(primary)",
   as: t("المقارنة بين مرحلتين بسنوات مختلفة داخل نفس الدولة؛ البرنامج بيعرض السنة جنب كل رقم.",
         "The comparison is between stages at different years inside the same country; the app shows the year next to each number."),
   cn: t("الفرق مش في اتجاه واحد في كل الدول، فمفيش قاعدة عامة. في مصر، الرقم بيقول فين الضغط النسبي أكبر داخل المنظومة.",
        "The sign of the difference is not the same in every country, so there is no general rule. For Egypt, the numbers say where the relative pressure is higher inside the system.")
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — four analyses on the teacher load since 2018 and on the
   two qualification measures side by side.
   ------------------------------------------------------------------------- */
ana({
 t: ["حِمل معلم الابتدائي: من 24.6 لـ31.9 تلميذ في 6 سنين — الأعلى في المجموعة", "Primary teacher load: from 24.6 to 31.9 pupils in six years, the highest in the group"],
 s: ["تغير نسبة التلاميذ للمعلمين في الابتدائي من 2018 لآخر رقم، ومقارنة مصر بأعلى وأقل دولة في العشر.",
     "The change in the primary pupil-teacher ratio from 2018 to the latest value, and Egypt against the highest and lowest of the ten countries."],
 inds: ["PTRHC.1"],
 run: function () {
  var g = chg("PTRHC.1", "EGY", 2018, 9999), L = latest("PTRHC.1", "EGY");
  if (!g.ok || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var r = rankOf("PTRHC.1", "EGY"), n = rankAt("PTRHC.1").length;
  var rows = rankAt("PTRHC.1"), second = rows[1] || null, lightest = rows[rows.length - 1] || null;
  var per = g.d / g.n, pctChg = safeDiv(g.d, g.a) * 100;
  return {
   html: figs([
     [t("سنة " + g.y0, "In " + g.y0), fmt(g.a, 1), t("تلميذ/معلم", "pupils/teacher"), nd("PTRHC.1")],
     [t("سنة " + g.y1, "In " + g.y1), fmt(g.b, 1), t("تلميذ/معلم", "pupils/teacher"), t("المرتبة ", "rank ") + (r ? r.rank + " / " + n : "—")],
     [t("التغير", "Change"), sgn(g.d, 1), t("تلميذ", "pupils"), sgn(per, 2) + t(" في السنة", " a year")],
     [t("نسبة التغير", "Relative change"), sgn(pctChg, 1) + "%", "", t("أثقل حِمل في المجموعة", "heaviest load in the group")]
   ]) + (second && lightest ? cap(t("الأثقل بعد مصر: " + esc(cname(second.cty)) + " بـ" + fmt(second.v, 1) + "، والأخف: " + esc(cname(lightest.cty)) + " بـ" + fmt(lightest.v, 1) + ". نسبة مصر للأخف ×" + fmt(safeDiv(L.v, lightest.v), 1) + ".",
        "Next heaviest after Egypt: " + esc(cname(second.cty)) + " at " + fmt(second.v, 1) + "; lightest: " + esc(cname(lightest.cty)) + " at " + fmt(lightest.v, 1) + ". Egypt over the lightest is " + fmt(safeDiv(L.v, lightest.v), 1) + " times.")) : ""),
   f: "change = " + fmt(g.b, 2) + " − " + fmt(g.a, 2) + " = " + fmt(g.d, 2) + " pupils over " + g.n + " years\nper year = " + fmt(g.d, 2) + " / " + g.n + " = " + fmt(per, 2) + "\nrelative = " + fmt(g.d, 2) + " / " + fmt(g.a, 2) + " × 100 = " + fmt(pctChg, 1) + "%",
   as: t("النسبة بتتقاس على تسجيل المعلمين والتلاميذ كما أبلغتهم الدولة، فلو التعيين اتأخر أو التسجيل زاد بسرعة، النسبة بتتحرك قبل ما أي حاجة تتغير في الفصل. المؤشر بيقول الحِمل العددي، ومش بيقول كفاءة التدريس.",
         "The ratio is measured on the teachers and pupils the country reported, so if hiring lags or enrolment grows fast the ratio moves before anything changes in the classroom. The indicator says the numerical load, not the quality of teaching."),
   cn: t("حِمل معلم الابتدائي في مصر زاد من " + fmt(g.a, 1) + " تلميذ سنة " + g.y0 + " لـ" + fmt(g.b, 1) + " سنة " + g.y1 + "، أي " + sgn(g.d, 1) + " تلميذ (" + sgn(pctChg, 1) + "%) في " + g.n + " سنين، بمعدل " + fmt(per, 2) + " تلميذ كل سنة. الرقم ده هو الأعلى في الدول العشر، و" + fmt(safeDiv(L.v, lightest ? lightest.v : null), 1) + " أضعاف الأخف. الحِمل زاد في نفس الفترة اللي إتمام الابتدائي وصل فيها السقف، يعني الزيادة في التسجيل مش مقابلة بتعيين.",
        "Egypt's primary pupil-teacher ratio rose from " + fmt(g.a, 1) + " pupils in " + g.y0 + " to " + fmt(g.b, 1) + " in " + g.y1 + ", " + sgn(g.d, 1) + " pupils (" + sgn(pctChg, 1) + "%) in " + g.n + " years, at " + fmt(per, 2) + " pupils a year. That is the highest in the ten countries, " + fmt(safeDiv(L.v, lightest ? lightest.v : null), 1) + " times the lightest. The load rose over the same years in which primary completion reached its ceiling: the growth in enrolment was not matched by hiring.")
  };
 }
});

ana({
 t: ["حِمل معلم الثانوي: من 10.7 لـ22.8 في 6 سنين — قفزة تحتاج مراجعة", "Secondary teacher load: from 10.7 to 22.8 in six years, a jump that needs review"],
 s: ["تغير نسبة التلاميذ للمعلمين في الثانوي من 2018 لآخر رقم، ومقارنة قفزة الثلاث سنين الأخيرة بالسنين اللي قبلها.",
     "The change in the secondary pupil-teacher ratio from 2018 to the latest value, and the last three years' jump against the years before it."],
 inds: ["PTRHC.2T3"],
 run: function () {
  var g = chg("PTRHC.2T3", "EGY", 2018, 9999), h = chg("PTRHC.2T3", "EGY", 2021, 9999), L = latest("PTRHC.2T3", "EGY");
  if (!g.ok || !h.ok || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var r = rankOf("PTRHC.2T3", "EGY"), n = rankAt("PTRHC.2T3").length;
  var pct = safeDiv(g.d, g.a) * 100, lateShare = safeDiv(h.d, g.d) * 100;
  return {
   html: figs([
     [t("سنة " + g.y0, "In " + g.y0), fmt(g.a, 1), t("تلميذ/معلم", "pupils/teacher"), nd("PTRHC.2T3")],
     [t("سنة " + L.y, "In " + L.y), fmt(L.v, 1), t("تلميذ/معلم", "pupils/teacher"), t("المرتبة ", "rank ") + (r ? r.rank + " / " + n : "—")],
     [t("التغير كله", "Whole change"), sgn(g.d, 1), t("تلميذ", "pupils"), sgn(pct, 1) + "%"],
     [t("منه في آخر " + h.n + " سنين", "Of it in the last " + h.n + " years"), sgn(h.d, 1), t("تلميذ", "pupils"), fmt(lateShare, 0) + t("% من الزيادة", "% of the increase")]
   ]),
   f: "change = " + fmt(L.v, 2) + " − " + fmt(g.a, 2) + " = " + fmt(g.d, 2) + " pupils in " + g.n + " years\nlast " + h.n + " years = " + fmt(h.b, 2) + " − " + fmt(h.a, 2) + " = " + fmt(h.d, 2) + " pupils\nshare in the last " + h.n + " years = " + fmt(h.d, 2) + " / " + fmt(g.d, 2) + " × 100 = " + fmt(lateShare, 1) + "%",
   as: t("النسبة حساسة لتسجيل المعلمين: أي تأخر في تحديث عدد المعلمين بيرفع النسبة من غير ما يزيد تلميذ واحد في الفصل. قفزة بالحجم ده في ثلاث سنين هي إشارة مراجعة للبيانات، والبرنامج بيعرضها كده.",
         "The ratio is sensitive to the teacher count: a lag in updating the number of teachers raises the ratio without a single extra pupil in a classroom. A jump that size in three years is a data-review signal, and the app shows it as one."),
   cn: t("حِمل معلم الثانوي زاد من " + fmt(g.a, 1) + " سنة " + g.y0 + " لـ" + fmt(L.v, 1) + " سنة " + L.y + "، أي " + sgn(g.d, 1) + " تلميذ (" + sgn(pct, 1) + "%)، و" + fmt(lateShare, 0) + "% من الزيادة دي حصلت في آخر " + h.n + " سنين بس. القفزة دي مش امتداد لاتجاه بطيء: هي تغير في المستوى، وأول حاجة تتأكد منها هي عدد المعلمين المسجل في السنتين الأخيرتين.",
        "Egypt's secondary pupil-teacher ratio rose from " + fmt(g.a, 1) + " in " + g.y0 + " to " + fmt(L.v, 1) + " in " + L.y + ", " + sgn(g.d, 1) + " pupils (" + sgn(pct, 1) + "%), and " + fmt(lateShare, 0) + "% of that increase came in the last " + h.n + " years alone. This is not the continuation of a slow trend but a change of level, and the first thing to check is the teacher count reported for the last two years.")
  };
 }
});

ana({
 t: ["مؤهل المعلم: 87.1% مهني مقابل 63.1% أكاديمي", "Teacher qualification: 87.1% professional against 63.1% academic"],
 s: ["المقياسين جنب بعض لنفس المعلمين، والفرق بينهم، وترتيب مصر في المقياس الأكاديمي بين الدول اللي عندها رقم.",
     "The two measures side by side for the same teachers, the gap between them, and Egypt's rank on the academic measure among the countries with a value."],
 inds: ["TRTP.1", "QUTPIS6.1"],
 run: function () {
  var p = latest("TRTP.1", "EGY"), a = latest("QUTPIS6.1", "EGY");
  if (!p || !a) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gap = p.v - a.v, r = rankOf("QUTPIS6.1", "EGY"), n = rankAt("QUTPIS6.1").length;
  var top = bestOf("QUTPIS6.1");
  return {
   html: figs([
     [t("المؤهل المهني " + p.y, "Professional " + p.y), fmt(p.v, 1), "%", nd("TRTP.1")],
     [t("المؤهل الأكاديمي " + a.y, "Academic " + a.y), fmt(a.v, 1), "%", nd("QUTPIS6.1")],
     [t("الفرق", "The gap"), sgn(gap, 1), t("نقطة مئوية", "percentage points"), t("المرتبة ", "rank ") + (r ? r.rank + " / " + n : "—")],
     [t("الأعلى في الأكاديمي", "Top on academic"), top ? fmt(top.v, 1) : "—", "%", top ? esc(cname(top.cty)) + " " + top.y : "—"]
   ]),
   f: "gap = TRTP.1(" + p.y + ") − QUTPIS6.1(" + a.y + ") = " + fmt(p.v, 2) + " − " + fmt(a.v, 2) + " = " + fmt(gap, 2) + " pp\ndistance to the top = " + (top ? fmt(top.v, 2) + " − " + fmt(a.v, 2) + " = " + fmt(top.v - a.v, 2) : "—") + " pp",
   as: t("المؤشرين من سنتين مختلفتين (المهني " + p.y + " والأكاديمي " + a.y + ")، وكل واحد بيقيس حاجة مختلفة: المؤهل المهني هو إعداد التدريس، والأكاديمي هو المستوى الدراسي. الفرق بينهم مش تراجع في نفس المقياس.",
         "The two come from different years (professional " + p.y + ", academic " + a.y + "), and each measures something different: the professional one is teacher training, the academic one is the level of schooling. The gap is not a decline on the same measure."),
   cn: t("سنة " + p.y + " كان " + fmt(p.v, 1) + "% من معلمي الابتدائي عندهم الحد الأدنى من المؤهل المهني، مقابل " + fmt(a.v, 1) + "% عندهم الحد الأدنى من المؤهل الأكاديمي سنة " + a.y + "، أي فرق " + fmt(gap, 1) + " نقطة. مصر " + (r ? r.rank + " من " + n : "—") + " في المقياس الأكاديمي" + (top ? "، و" + fmt(top.v - a.v, 1) + " نقطة تحت " + cname(top.cty) : "") + ": إعداد التدريس أقوى من الخلفية الدراسية، والفرق ده هو اللي بيتحرك بالتعيين والتدريب.",
        "In " + p.y + " " + fmt(p.v, 1) + "% of primary teachers held the minimum professional qualification, against " + fmt(a.v, 1) + "% holding the minimum academic one in " + a.y + ", a gap of " + fmt(gap, 1) + " points. Egypt ranks " + (r ? r.rank + " of " + n : "—") + " on the academic measure" + (top ? ", " + fmt(top.v - a.v, 1) + " points below " + cname(top.cty) : "") + ": teacher training is stronger than the teachers' own schooling, and that gap is what hiring and training move.")
  };
 }
});

ana({
 t: ["لو حِمل معلم الابتدائي كمّل بنفس معدل 2018–2024", "If the primary teacher load keeps its 2018–2024 pace"],
 s: ["إسقاط حِمل المعلم حتى 2030 بالمعدل المرصود، وحساب عكسي: إيه المطلوب للرجوع لمستوى 2018.",
     "A projection of the teacher load to 2030 at the observed pace, and the reverse calculation: what it takes to return to the 2018 level."],
 inds: ["PTRHC.1"],
 run: function () {
  var g = chg("PTRHC.1", "EGY", 2018, 9999);
  if (!g.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var S = simBlock({ code: "PTRHC.1", horizon: 2030, from: 2018, mode: "add", target: g.a, unit: ["تلميذ في السنة", "pupils a year"] });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return {
   html: S.html,
   as: t("المعدل ثابت، وعدد التلاميذ وعدد المعلمين مش متوقعين هنا؛ الرقم بيقول إيه اللي يحصل لو النسبة كمّلت بنفس السرعة. الرجوع لمستوى 2018 هدف حسابي، مش هدف سياسة.",
         "The rate is held constant and neither pupil numbers nor teacher numbers are forecast here; the number says what happens if the ratio keeps its speed. Returning to the 2018 level is an arithmetic target, not a policy one."),
   cn: t("بمعدل " + fmt(S.shown, 2) + " تلميذ في السنة، حِمل معلم الابتدائي يوصل " + fmt(S.end[1], 1) + " تلميذ سنة " + S.hz + "، أي " + sgn(S.end[1] - S.L.v, 1) + " عن آخر رقم مقاس. عشان يرجع لمستوى " + g.y0 + " (" + fmt(g.a, 1) + ") سنة " + S.hz + " محتاج " + fmt(S.need, 2) + " تلميذ في السنة، يعني عكس الاتجاه الحالي بالكامل — تدبير أعداد المعلمين لازم يسبق النمو في التسجيل، مش يلحقه.",
        "At " + fmt(S.shown, 2) + " pupils a year the primary load reaches " + fmt(S.end[1], 1) + " in " + S.hz + ", " + sgn(S.end[1] - S.L.v, 1) + " from the latest measured value. To return to the " + g.y0 + " level (" + fmt(g.a, 1) + ") by " + S.hz + " needs " + fmt(S.need, 2) + " pupils a year, the current direction exactly reversed: teacher supply has to run ahead of enrolment growth, not behind it.")
  };
 }
});
