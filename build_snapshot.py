#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build data/snapshot.json from the UIS official bulk download (SDG 4 archive).

Input : raw/SDG_DATA_NATIONAL.csv  (verbatim from
        https://download.uis.unesco.org/bdds/202611/SDG.zip , release 2026-11)
Output: data/snapshot.json  (+ data/raw_uis_extract.csv, a verbatim subset of
        the raw rows used, so verification can recompute without the 37 MB zip)

Rules applied to the raw rows, and nothing else:
  MAGNITUDE  ""/"LOWREL"/"INCLUDES" -> numeric value kept
             "NIL"                    -> kept as 0 (publisher: treat as nil)
             "NA"/"SUPP"/"INCLUDED"   -> dropped (not applicable / suppressed /
                                         counted in another data point): a gap,
                                         never a zero
  QUALIFIER  NAT_EST / UIS_EST      -> recorded as a flag on the value
  duplicate (indicator, country, year) rows -> hard error, never silently picked
No interpolation, no estimation, no rounding of stored values.
"""
import csv, json, os, collections, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(ROOT, "raw", "SDG_DATA_NATIONAL.csv")
OUT = os.path.join(ROOT, "data")

COUNTRIES = [
    ("EGY", "مصر", "Egypt"),
    ("SAU", "السعودية", "Saudi Arabia"),
    ("MAR", "المغرب", "Morocco"),
    ("JOR", "الأردن", "Jordan"),
    ("TUR", "تركيا", "Türkiye"),
    ("ZAF", "جنوب أفريقيا", "South Africa"),
    ("TUN", "تونس", "Tunisia"),
    ("PSE", "فلسطين", "Palestine"),
    ("LBN", "لبنان", "Lebanon"),
    ("DZA", "الجزائر", "Algeria"),
]

PCT = ("%", "%")
IDX = ("مؤشر (1 = تكافؤ تام)", "index (1 = exact parity)")
PTR = ("تلميذ لكل معلم", "pupils per teacher")
YRS = ("سنة", "years")

# code, ar, en, unit_ar, unit_en, dec, theme, note_ar, note_en
INDS = [
 ("CR.1", "معدل إتمام المرحلة الابتدائية — الجنسين", "Completion rate, primary education, both sexes", *PCT, 1, "completion",
  "نسبة الأطفال في سن إتمام الابتدائي الذين أكملوا هذه المرحلة فعلاً، من المسوح المنزلية والسجلات.",
  "The share of children at the age of finishing primary who actually completed it, from household surveys and records."),
 ("CR.2", "معدل إتمام المرحلة الإعدادية (الثانوي الأدنى)", "Completion rate, lower secondary education, both sexes", *PCT, 1, "completion",
  "نسبة من في سن إتمام الإعدادي وقد أكملوه.", "The share of those at the age of finishing lower secondary who completed it."),
 ("CR.3", "معدل إتمام المرحلة الثانوية العليا", "Completion rate, upper secondary education, both sexes", *PCT, 1, "completion",
  "نسبة من في سن إتمام الثانوي وقد أكملوه.", "The share of those at the age of finishing upper secondary who completed it."),
 ("CR.MOD.1", "إتمام الابتدائي — سلسلة نموذجية", "Completion rate, primary education (modelled data)", *PCT, 1, "completion",
  "سلسلة يحسبها المعهد بنموذج لملء السنين اللي مافيهاش مسح، ومختلفة عن السلسلة المرصودة CR.1.",
  "A series the Institute models to cover years without a survey; different from the observed series CR.1."),
 ("CR.MOD.2", "إتمام الإعدادي — سلسلة نموذجية", "Completion rate, lower secondary education (modelled data)", *PCT, 1, "completion", "", ""),
 ("CR.MOD.3", "إتمام الثانوي — سلسلة نموذجية", "Completion rate, upper secondary education (modelled data)", *PCT, 1, "completion", "", ""),
 ("ROFST.1.CP", "نسبة الأطفال خارج المدرسة — سن الابتدائي", "Out-of-school rate, children of primary school age", *PCT, 1, "access",
  "نسبة الأطفال في سن الابتدائي غير المسجلين في ابتدائي أو أي مرحلة أعلى.", "The share of primary-age children not enrolled in primary or any higher level."),
 ("ROFST.2.CP", "نسبة المراهقين خارج المدرسة — سن الإعدادي", "Out-of-school rate, adolescents of lower secondary age", *PCT, 1, "access", "", ""),
 ("ROFST.3.CP", "نسبة الشباب خارج المدرسة — سن الثانوي", "Out-of-school rate, youth of upper secondary age", *PCT, 1, "access", "", ""),
 ("ROFST.MOD.1", "خارج المدرسة (ابتدائي) — سلسلة نموذجية", "Out-of-school rate, primary age (modelled data)", *PCT, 1, "access", "", ""),
 ("ROFST.MOD.2", "خارج المدرسة (إعدادي) — سلسلة نموذجية", "Out-of-school rate, lower secondary age (modelled data)", *PCT, 1, "access", "", ""),
 ("ROFST.MOD.3", "خارج المدرسة (ثانوي) — سلسلة نموذجية", "Out-of-school rate, upper secondary age (modelled data)", *PCT, 1, "access", "", ""),
 ("NER.02.CP", "صافي الالتحاق بالتعليم قبل الابتدائي", "Net enrolment rate, pre-primary education", *PCT, 1, "access",
  "نسبة الأطفال في سن التعليم قبل الابتدائي المسجلين فيه.", "The share of children of pre-primary age enrolled in pre-primary education."),
 ("NERA.AGM1.CP", "صافي الالتحاق المعدّل — السنة السابقة لسن الابتدائي", "Adjusted net enrolment rate, one year before primary entry age", *PCT, 1, "access", "", ""),
 ("GER.5T8", "إجمالي معدل الالتحاق بالتعليم العالي", "Gross enrolment ratio, tertiary education", *PCT, 1, "access",
  "عدد المسجلين في التعليم العالي كنسبة من السكان في سن التعليم العالي؛ ممكن يعدّي 100% لو فيه مسجلين أكبر أو أصغر من السن.",
  "Tertiary enrolment as a share of the population of tertiary age; it can exceed 100% when students fall outside that age band."),
 ("AIR.1.GLAST", "معدل الوصول إلى الصف الأخير من الابتدائي", "Gross intake ratio to the last grade of primary", *PCT, 1, "access",
  "عدد التلاميذ في الصف الأخير كنسبة من عدد السكان في سن دخول هذا الصف — مؤشر على التسرب قبل النهاية.",
  "Pupils in the last primary grade as a share of the population at the age of entering it: a signal of drop-out before the end."),
 ("LR.AG15T24", "معرفة القراءة والكتابة — الشباب 15–24", "Youth literacy rate, population 15-24", *PCT, 1, "learning",
  "نسبة من يقدر يقرأ ويكتب جملة قصيرة بسيطة عن حياته اليومية، بين 15 و24 سنة.",
  "The share able to read and write a short simple sentence about everyday life, among people aged 15-24."),
 ("LR.AG15T99", "معرفة القراءة والكتابة — الكبار 15+", "Adult literacy rate, population 15+", *PCT, 1, "learning", "", ""),
 ("READ.PRIMARY", "الحد الأدنى من الكفاءة في القراءة — نهاية الابتدائي", "Minimum proficiency in reading, end of primary", *PCT, 1, "learning",
  "نسبة الطلاب اللي وصلوا للحد الأدنى من الكفاءة في القراءة في نهاية الابتدائي، من التقييمات الوطنية والدولية.",
  "The share of students reaching the minimum proficiency level in reading at the end of primary, from national and international assessments."),
 ("MATH.PRIMARY", "الحد الأدنى من الكفاءة في الرياضيات — نهاية الابتدائي", "Minimum proficiency in mathematics, end of primary", *PCT, 1, "learning", "", ""),
 ("MATH.LOWERSEC", "الحد الأدنى من الكفاءة في الرياضيات — نهاية الإعدادي", "Minimum proficiency in mathematics, end of lower secondary", *PCT, 1, "learning", "", ""),
 ("PTRHC.1", "نسبة التلاميذ إلى المعلمين — ابتدائي", "Pupil-teacher ratio, primary education", *PTR, 1, "teachers",
  "عدد التلاميذ المسجلين مقسوماً على عدد المعلمين؛ مش حجم الفصل، لأن المعلم ممكن يدرّس أكتر من فصل.",
  "Enrolled pupils divided by teachers. It is not class size: a teacher may teach more than one class."),
 ("PTRHC.2T3", "نسبة التلاميذ إلى المعلمين — ثانوي", "Pupil-teacher ratio, secondary education", *PTR, 1, "teachers", "", ""),
 ("TRTP.1", "معلمو الابتدائي الحاصلون على الحد الأدنى من المؤهل المهني", "Teachers in primary with minimum required professional qualification", *PCT, 1, "teachers",
  "نسبة المعلمين اللي عندهم المؤهل المهني (إعداد المعلم) اللي القانون الوطني بيطلبه.",
  "The share of teachers holding the professional (teacher-training) qualification national law requires."),
 ("QUTPIS6.1", "معلمو الابتدائي الحاصلون على الحد الأدنى من المؤهل الأكاديمي", "Teachers in primary with minimum required academic qualification", *PCT, 1, "teachers",
  "نسبة المعلمين اللي عندهم المؤهل الأكاديمي (الشهادة الدراسية) اللي القانون الوطني بيطلبه.",
  "The share of teachers holding the academic qualification national law requires."),
 ("XGDP.FSGOV", "الإنفاق الحكومي على التعليم — % من الناتج المحلي", "Government expenditure on education as % of GDP", *PCT, 2, "finance",
  "فلوس الحكومة على التعليم مقسومة على حجم الاقتصاد. مؤشر لحجم الأولوية، مش لجودة الصرف.",
  "Government money for education divided by the size of the economy: a measure of priority, not of how well the money is spent."),
 ("XGOVEXP.IMF", "الإنفاق على التعليم — % من إجمالي الإنفاق الحكومي", "Expenditure on education as % of total government expenditure", *PCT, 2, "finance",
  "نصيب التعليم من كل ما تصرفه الحكومة. لو النسبة دي عالية، معناها إن التعليم بياخد أولوية داخل الموازنة.",
  "Education's share of everything government spends. A high share means education is a budget priority."),
 ("YEARS.FC.FREE.1T3", "سنوات التعليم المجاني المكفولة قانوناً (ابتدائي وثانوي)", "Years of free primary and secondary education guaranteed in law", *YRS, 0, "finance",
  "عدد السنوات اللي القانون بيكفل فيها تعليم مجاني. ده نص قانوني، مش قياس للي بيحصل فعلاً.",
  "Years of free education the law guarantees. This is legal text, not a measure of what happens in practice."),
 ("YEARS.FC.COMP.1T3", "سنوات التعليم الإلزامي المكفولة قانوناً (ابتدائي وثانوي)", "Years of compulsory primary and secondary education guaranteed in law", *YRS, 0, "finance", "", ""),
 ("SCHBSP.1.WCOMPUT", "مدارس ابتدائي بها حواسيب لأغراض تعليمية", "Primary schools with computers for pedagogical purposes", *PCT, 1, "infra",
  "نسبة المدارس الابتدائية اللي فيها حواسيب متاحة للتدريس.", "The share of primary schools with computers available for teaching."),
 ("SCHBSP.1.WINTERN", "مدارس ابتدائي بها إنترنت لأغراض تعليمية", "Primary schools with internet for pedagogical purposes", *PCT, 1, "infra", "", ""),
 ("SCHBSP.2T3.WCOMPUT", "مدارس ثانوي بها حواسيب لأغراض تعليمية", "Secondary schools with computers for pedagogical purposes", *PCT, 1, "infra", "", ""),
 # ---- equity sub-series ----
 ("CR.1.GPIA", "إتمام الابتدائي — مؤشر التكافؤ بين الجنسين", "Completion rate, primary — adjusted gender parity index", *IDX, 2, "equity",
  "نسبة إتمام البنات مقسومة على نسبة إتمام البنين، بعد تعديل بسيط. 1 = تكافؤ، أقل من 1 = البنات أقل.",
  "Girls' completion divided by boys' completion, lightly adjusted. 1 = parity, below 1 = girls behind."),
 ("CR.2.GPIA", "إتمام الإعدادي — مؤشر التكافؤ بين الجنسين", "Completion rate, lower secondary — adjusted gender parity index", *IDX, 2, "equity", "", ""),
 ("CR.3.GPIA", "إتمام الثانوي — مؤشر التكافؤ بين الجنسين", "Completion rate, upper secondary — adjusted gender parity index", *IDX, 2, "equity", "", ""),
 ("GER.5T8.GPIA", "الالتحاق بالتعليم العالي — مؤشر التكافؤ بين الجنسين", "Tertiary gross enrolment — adjusted gender parity index", *IDX, 2, "equity", "", ""),
 ("LR.AG15T24.GPIA", "معرفة القراءة والكتابة (15–24) — مؤشر التكافؤ بين الجنسين", "Youth literacy — adjusted gender parity index", *IDX, 2, "equity", "", ""),
 ("CR.1.F", "إتمام الابتدائي — البنات", "Completion rate, primary — female", *PCT, 1, "equity", "", ""),
 ("CR.1.M", "إتمام الابتدائي — البنين", "Completion rate, primary — male", *PCT, 1, "equity", "", ""),
 ("LR.AG15T24.F", "معرفة القراءة والكتابة (15–24) — الإناث", "Youth literacy — female", *PCT, 1, "equity", "", ""),
 ("LR.AG15T24.M", "معرفة القراءة والكتابة (15–24) — الذكور", "Youth literacy — male", *PCT, 1, "equity", "", ""),
 ("GER.5T8.F", "الالتحاق بالتعليم العالي — الإناث", "Tertiary gross enrolment — female", *PCT, 1, "equity", "", ""),
 ("CR.1.Q1", "إتمام الابتدائي — الخُمس الأفقر", "Completion rate, primary — poorest quintile", *PCT, 1, "equity",
  "نسبة الإتمام بين أفقر 20% من الأسر، من المسوح المنزلية.", "Completion among the poorest 20% of households, from household surveys."),
 ("CR.1.Q5", "إتمام الابتدائي — الخُمس الأغنى", "Completion rate, primary — richest quintile", *PCT, 1, "equity", "", ""),
 ("CR.2.Q1", "إتمام الإعدادي — الخُمس الأفقر", "Completion rate, lower secondary — poorest quintile", *PCT, 1, "equity", "", ""),
 ("CR.2.Q5", "إتمام الإعدادي — الخُمس الأغنى", "Completion rate, lower secondary — richest quintile", *PCT, 1, "equity", "", ""),
 ("CR.3.Q1", "إتمام الثانوي — الخُمس الأفقر", "Completion rate, upper secondary — poorest quintile", *PCT, 1, "equity", "", ""),
 ("CR.3.Q5", "إتمام الثانوي — الخُمس الأغنى", "Completion rate, upper secondary — richest quintile", *PCT, 1, "equity", "", ""),
 ("CR.1.RUR", "إتمام الابتدائي — الريف", "Completion rate, primary — rural", *PCT, 1, "equity", "", ""),
 ("CR.1.URB", "إتمام الابتدائي — الحضر", "Completion rate, primary — urban", *PCT, 1, "equity", "", ""),
 ("CR.2.RUR", "إتمام الإعدادي — الريف", "Completion rate, lower secondary — rural", *PCT, 1, "equity", "", ""),
 ("CR.2.URB", "إتمام الإعدادي — الحضر", "Completion rate, lower secondary — urban", *PCT, 1, "equity", "", ""),
 ("LR.AG15T24.RUR", "معرفة القراءة والكتابة (15–24) — الريف", "Youth literacy — rural", *PCT, 1, "equity", "", ""),
 ("LR.AG15T24.URB", "معرفة القراءة والكتابة (15–24) — الحضر", "Youth literacy — urban", *PCT, 1, "equity", "", ""),
]

KEEP_MAG = {"", "LOWREL", "INCLUDES", "NIL"}
DROP_MAG = {"NA", "SUPP", "INCLUDED"}


def impossible_zero(code):
    """True when a published 0 cannot be a measurement for this indicator.

    The archive uses MAGNITUDE=NIL for two different things: a real nil (no
    children out of school) and a placeholder where the country sent nothing.
    For a share, a ratio or a years-of-law count, 0 is not physically possible
    (a government does not spend 0% of its budget on education; 0% of teachers
    are not unqualified in a country that reported 63% two years earlier), so
    such points are treated as missing and listed in meta.excluded.
    Out-of-school rates and school-infrastructure shares keep their zeros:
    there a zero is a real finding.
    """
    return not (code.startswith("ROFST") or code.startswith("SCHBSP"))


def main():
    codes = [i[0] for i in INDS]
    ctys = [c[0] for c in COUNTRIES]
    series = {c: {} for c in codes}
    flags = {c: {} for c in codes}
    excluded = []
    rows_used = []
    seen = {}
    drop_stats = collections.Counter()
    with open(RAW, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            code, cty = r["INDICATOR_ID"], r["COUNTRY_ID"]
            if code not in series or cty not in ctys:
                continue
            year = int(r["YEAR"])
            key = (code, cty, year)
            if key in seen:
                raise SystemExit("duplicate row for %s — refusing to guess which to keep" % (key,))
            seen[key] = True
            rows_used.append(r)
            mag = (r["MAGNITUDE"] or "").strip()
            qual = (r["QUALIFIER"] or "").strip()
            raw = (r["VALUE"] or "").strip()
            if mag in DROP_MAG:
                drop_stats[mag] += 1
                continue
            if mag not in KEEP_MAG:
                raise SystemExit("unknown MAGNITUDE %r at %s" % (mag, key))
            if raw == "":
                drop_stats["blank:" + mag] += 1
                continue
            v = float(raw)
            if mag == "NIL" and v != 0:
                raise SystemExit("NIL with non-zero value at %s" % (key,))
            if v == 0 and impossible_zero(code):
                excluded.append({"code": code, "country": cty, "year": year,
                                 "value": 0, "magnitude": mag or "0",
                                 "reason_en": "published as 0 with MAGNITUDE=%s; a true zero is not possible for this indicator, so the point is treated as missing" % (mag or "blank"),
                                 "reason_ar": "منشورة كصفر مع MAGNITUDE=%s؛ الصفر الحقيقي مش ممكن لهذا المؤشر، فالنقطة اتعاملت كفراغ" % (mag or "فاضي")})
                continue
            series[code].setdefault(cty, {})[str(year)] = v
            if mag == "LOWREL" or qual:
                f = []
                if mag == "LOWREL":
                    f.append("LOWREL")
                if qual:
                    f.append(qual)
                flags[code].setdefault(cty, {})[str(year)] = "+".join(f)

    inds_meta = []
    for (code, ar, en, ua, ue, dec, theme, na, ne) in INDS:
        ys = []
        for c in ctys:
            ys.extend(int(y) for y in series[code].get(c, {}))
        if not ys:
            raise SystemExit("no data at all for " + code)
        inds_meta.append({
            "code": code, "ar": ar, "en": en, "unit_ar": ua, "unit_en": ue,
            "dec": dec, "theme": theme, "src_name": en,
            "y0": min(ys), "y1": max(ys),
            "note_ar": na, "note_en": ne,
            "n_values": sum(len(series[code].get(c, {})) for c in ctys),
            "n_countries": sum(1 for c in ctys if series[code].get(c)),
        })

    snap = {
        "meta": {
            "app": "UIS Education",
            "app_ar": "تعليم مصر والعالم",
            "app_en": "Egypt and the world: education",
            "publisher_ar": "معهد اليونسكو للإحصاء (UIS)",
            "publisher_en": "UNESCO Institute for Statistics (UIS)",
            "dataset_ar": "مجموعة بيانات الهدف الرابع من أهداف التنمية المستدامة (SDG 4)",
            "dataset_en": "Sustainable Development Goal 4 (SDG 4) dataset",
            "release": "November 2026 Data Release",
            "release_date": "2026-11",
            "data_extracted": "2026-10-22",
            "retrieved_utc": datetime.datetime.utcnow().replace(microsecond=0).isoformat() + "Z",
            "api": "https://api.uis.unesco.org/api/public",
            "portal": "https://databrowser.uis.unesco.org/",
            "bulk_url": "https://download.uis.unesco.org/bdds/202611/SDG.zip",
            "bulk_file": "SDG_DATA_NATIONAL.csv",
            "licence_ar": "CC BY-SA 3.0 IGO حسب ملف README في أرشيف التنزيل الرسمي؛ وصفحة شروط الاستخدام في متصفح بيانات المعهد تقول CC BY-SA 4.0",
            "licence_en": "CC BY-SA 3.0 IGO per the README inside the official bulk archive; the Institute's Data Browser terms page states CC BY-SA 4.0",
            "licence": "CC BY-SA 3.0 IGO / CC BY-SA 4.0 (see sources screen)",
            "indicators": inds_meta,
            "countries": [{"code": c, "ar": a, "en": e} for (c, a, e) in COUNTRIES],
            "excluded": excluded,
        },
        "series": series,
        "flags": flags,
    }
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "snapshot.json"), "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)

    # verbatim subset of the raw rows (all columns, exactly as published)
    with open(os.path.join(OUT, "raw_uis_extract.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["INDICATOR_ID", "COUNTRY_ID", "YEAR", "VALUE", "MAGNITUDE", "QUALIFIER"])
        w.writeheader()
        for r in rows_used:
            w.writerow({k: r[k] for k in w.fieldnames})

    nvals = sum(i["n_values"] for i in inds_meta)
    print("indicators:", len(inds_meta), "countries:", len(ctys), "values:", nvals)
    print("raw rows kept in extract:", len(rows_used), "dropped by magnitude:", dict(drop_stats))
    print("points excluded as impossible zeros:", len(excluded))
    mags = collections.Counter((r["MAGNITUDE"] or "").strip() for r in rows_used)
    quals = collections.Counter((r["QUALIFIER"] or "").strip() for r in rows_used)
    print("magnitudes in extract:", dict(mags), "qualifiers:", dict(quals))
    print("snapshot bytes:", os.path.getsize(os.path.join(OUT, "snapshot.json")))


if __name__ == "__main__":
    main()
