#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Independent verification of the rendered app.

Three separate checks, deliberately sharing no code with the app:

1. RAW RECOMPUTE — read data/raw_uis_extract.csv (a verbatim subset of the
   publisher's SDG_DATA_NATIONAL.csv), apply the documented rules with this
   script's own code, and compare the result with the number the rendered page
   prints for the same indicator / country / year.
2. LIVE SOURCE — ask the UIS public API for a sample of the same figures and
   compare it with both the raw extract and the rendered page, so a stale or
   mistyped snapshot cannot pass.
3. RENDER SCAN — load every screen in both languages and fail on a JS error,
   on NaN/undefined in the rendered text, or on an empty screen.

    python3 verify.py
"""
import csv, html as htmllib, json, os, re, subprocess, sys, urllib.request, urllib.parse, datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = "file://" + os.path.join(ROOT, "app", "UIS-Education.html")
RAW = os.path.join(ROOT, "data", "raw_uis_extract.csv")
SNAP = os.path.join(ROOT, "data", "snapshot.json")
OUT = os.path.join(ROOT, "data", "verification.json")

DROP_MAG = {"NA", "SUPP", "INCLUDED"}

# figures checked: indicator, country, year  (45 figures across 22 indicators;
# 13 of them are the points the December 2026 analyses were built on)
PICKS = [
    ("CR.1", "EGY", 2024), ("CR.1", "EGY", 2000), ("CR.1", "ZAF", 2026),
    ("CR.2", "EGY", 2024), ("CR.3", "EGY", 2024), ("CR.3", "PSE", 2020),
    ("CR.MOD.1", "EGY", 2025), ("CR.MOD.3", "MAR", 2015),
    ("ROFST.1.CP", "EGY", 2024), ("ROFST.1.CP", "MAR", 2020),
    ("ROFST.3.CP", "EGY", 2024), ("ROFST.MOD.2", "EGY", 2010),
    ("NER.02.CP", "EGY", 2024), ("NERA.AGM1.CP", "JOR", 2017),
    ("GER.5T8", "EGY", 2025), ("GER.5T8", "TUN", 2000),
    ("LR.AG15T24", "EGY", 2024), ("LR.AG15T99", "SAU", 2020),
    ("PTRHC.1", "EGY", 2024), ("PTRHC.2T3", "JOR", 2018),
    ("TRTP.1", "EGY", 2024), ("QUTPIS6.1", "EGY", 2022),
    ("XGDP.FSGOV", "EGY", 2008), ("XGOVEXP.IMF", "MAR", 2020),
    ("READ.PRIMARY", "EGY", 2023), ("MATH.LOWERSEC", "EGY", 2019),
    ("CR.1.Q1", "EGY", 2023), ("CR.1.Q5", "EGY", 2023),
    ("CR.1.GPIA", "EGY", 2024), ("YEARS.FC.FREE.1T3", "EGY", 2025),
    ("SCHBSP.1.WCOMPUT", "EGY", 2024), ("LR.AG15T24.F", "EGY", 2024),
    # added December 2026 with the new analyses
    ("SCHBSP.1.WINTERN", "EGY", 2019), ("SCHBSP.1.WINTERN", "EGY", 2023),
    ("SCHBSP.1.WCOMPUT", "EGY", 2019), ("PTRHC.1", "EGY", 2018),
    ("PTRHC.2T3", "EGY", 2021), ("CR.3.Q1", "EGY", 2015),
    ("CR.1.Q1", "EGY", 2005), ("LR.AG15T99", "EGY", 2017),
    ("AIR.1.GLAST", "EGY", 2000), ("ROFST.3.CP", "EGY", 2014),
    ("NER.02.CP", "EGY", 2000), ("YEARS.FC.COMP.1T3", "EGY", 2014),
    ("MATH.LOWERSEC", "EGY", 2007),
]
API_PICKS = [("CR.1", "EGY", 2024), ("CR.3", "EGY", 2024), ("ROFST.3.CP", "EGY", 2024),
             ("GER.5T8", "EGY", 2025), ("PTRHC.1", "EGY", 2024), ("LR.AG15T24", "EGY", 2024),
             ("XGDP.FSGOV", "EGY", 2008), ("CR.1.Q1", "EGY", 2023)]


def impossible_zero(code):
    return not (code.startswith("ROFST") or code.startswith("SCHBSP"))


def read_raw():
    """Own reading of the publisher's rows: no app code, no snapshot used."""
    out = {}
    with open(RAW, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            if (r["MAGNITUDE"] or "").strip() in DROP_MAG:
                continue
            raw = (r["VALUE"] or "").strip()
            if raw == "":
                continue
            v = float(raw)
            if v == 0 and impossible_zero(r["INDICATOR_ID"]):
                continue          # published as 0 where a true 0 is impossible
            out[(r["INDICATOR_ID"], r["COUNTRY_ID"], int(r["YEAR"]))] = v
    return out


def api_value(code, cty, year):
    url = "https://api.uis.unesco.org/api/public/data/indicators?indicators=%s&geoUnit=%s" % (
        urllib.parse.quote(code), urllib.parse.quote(cty))
    with urllib.request.urlopen(url, timeout=90) as r:
        data = json.load(r)
    for rec in data.get("records", []):
        if rec.get("indicatorId") != code or rec.get("geoUnit") != cty:
            continue
        if int(rec.get("year", -1)) != year:
            continue
        if (rec.get("magnitude") or "") in DROP_MAG:
            continue
        if rec.get("value") is None:
            continue
        return float(rec["value"]), url
    return None, url


def dom(url):
    p = subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
                        "--virtual-time-budget=6000", "--dump-dom", url],
                       capture_output=True, text=True, timeout=180)
    return p.stdout


def series_cell(html, year, col):
    """Read the cell for `year` and column index `col` from the series table."""
    m = re.search(r"<tbody>(.*?)</tbody>", html, re.S)
    if not m:
        return None
    for tr in re.findall(r"<tr>(.*?)</tr>", m.group(1), re.S):
        cells = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
        if not cells or cells[0].strip() != str(year):
            continue
        if col >= len(cells):
            return None
        txt = re.sub(r"<[^>]+>", "", cells[col]).replace(",", "").strip()
        if txt in ("—", "", "-"):
            return None
        # the cell may carry the publisher's quality flag after the number (87.3U)
        m2 = re.match(r"[\u2212-]?\d+(?:\.\d+)?", txt)
        return float(m2.group(0).replace("\u2212", "-")) if m2 else None
    return None


def scan_render():
    """Every screen, both languages: no JS error, no NaN/undefined, not empty."""
    problems = []
    screens = ["overview", "series", "compare", "simulate", "analyses", "sources"]
    for lg in ("ar", "en"):
        for sc in screens:
            html = dom(APP + "?lang=%s#%s" % (lg, sc))
            m = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
            body = m.group(1) if m else ""
            for bad in ("NaN", "undefined", "Infinity", "[object"):
                if bad in body:
                    problems.append("%s/%s contains %s" % (lg, sc, bad))
            if len(body) < 800:
                problems.append("%s/%s rendered only %d chars" % (lg, sc, len(body)))
    html = dom(APP + "?lang=en&selftest=1")
    m = re.search(r"SELFTEST (\{.*?\})</pre>", html, re.S)
    if not m:
        problems.append("self-test did not report")
        return problems, None
    rep = json.loads(m.group(1))
    if rep["errors"]:
        problems.append("JS errors: %s" % rep["errors"][:3])
    for lg, v in rep["langs"].items():
        if v["analyses"] < rep["counts"]["analyses"]:
            problems.append("%s: only %d of %d analyses rendered" % (lg, v["analyses"], rep["counts"]["analyses"]))
        if v["details"] < rep["counts"]["analyses"]:
            problems.append("%s: only %d explanation blocks on analyses" % (lg, v["details"]))
        if v["empty"]:
            problems.append("%s: empty screens %s" % (lg, v["empty"]))
    return problems, rep



# ---------------------------------------------------------------------------
# 2b. DERIVED FIGURES — the arithmetic the new analyses print, recomputed here
#     from the raw rows and matched against the number the rendered analysis
#     card shows. Nothing here uses the snapshot or the app's code.
# ---------------------------------------------------------------------------
def _v(raw, code, cty, year):
    val = raw.get((code, cty, year))
    if val is None:
        raise KeyError("%s %s %d not in raw" % (code, cty, year))
    return val


DERIVED = [
    (17, "100 - CR.1(EGY,2024)", 2, lambda r: 100 - _v(r, "CR.1", "EGY", 2024)),
    (18, "AIR.1.GLAST(2024) - CR.1(2024)", 2, lambda r: _v(r, "AIR.1.GLAST", "EGY", 2024) - _v(r, "CR.1", "EGY", 2024)),
    (19, "NER.02.CP(2024) / CR.1(2024) * 100", 2, lambda r: _v(r, "NER.02.CP", "EGY", 2024) / _v(r, "CR.1", "EGY", 2024) * 100),
    (19, "NER.02.CP(2024) - NER.02.CP(1999)", 2, lambda r: _v(r, "NER.02.CP", "EGY", 2024) - _v(r, "NER.02.CP", "EGY", 1999)),
    (20, "(100 - CR.1(2024)) / 6", 3, lambda r: (100 - _v(r, "CR.1", "EGY", 2024)) / 6),
    (37, "(MATH.LOWERSEC(2019) - MATH.LOWERSEC(2007)) / 12", 3,
     lambda r: (_v(r, "MATH.LOWERSEC", "EGY", 2019) - _v(r, "MATH.LOWERSEC", "EGY", 2007)) / 12),
    (48, "PTRHC.1(2024) - PTRHC.1(2018)", 2, lambda r: _v(r, "PTRHC.1", "EGY", 2024) - _v(r, "PTRHC.1", "EGY", 2018)),
    (49, "PTRHC.2T3(2024) - PTRHC.2T3(2018)", 2, lambda r: _v(r, "PTRHC.2T3", "EGY", 2024) - _v(r, "PTRHC.2T3", "EGY", 2018)),
    (50, "TRTP.1(2024) - QUTPIS6.1(2022)", 2, lambda r: _v(r, "TRTP.1", "EGY", 2024) - _v(r, "QUTPIS6.1", "EGY", 2022)),
    (62, "XGDP.FSGOV(2008) - XGDP.FSGOV(1982)", 2, lambda r: _v(r, "XGDP.FSGOV", "EGY", 2008) - _v(r, "XGDP.FSGOV", "EGY", 1982)),
    (64, "(CR.3(2014) - CR.3(2000)) / 14", 3, lambda r: (_v(r, "CR.3", "EGY", 2014) - _v(r, "CR.3", "EGY", 2000)) / 14),
    (79, "CR.3.Q5(2023) - CR.3.Q1(2023)", 2, lambda r: _v(r, "CR.3.Q5", "EGY", 2023) - _v(r, "CR.3.Q1", "EGY", 2023)),
    (80, "CR.1.Q1(2023) - CR.3.Q1(2023)", 2, lambda r: _v(r, "CR.1.Q1", "EGY", 2023) - _v(r, "CR.3.Q1", "EGY", 2023)),
    (81, "CR.1.Q1(2023) - CR.1.Q1(2005)", 2, lambda r: _v(r, "CR.1.Q1", "EGY", 2023) - _v(r, "CR.1.Q1", "EGY", 2005)),
    (95, "CR.3(2024) + ROFST.3.CP(2024)", 1, lambda r: _v(r, "CR.3", "EGY", 2024) + _v(r, "ROFST.3.CP", "EGY", 2024)),
    (96, "ROFST.MOD.3(2024) - ROFST.3.CP(2024)", 1, lambda r: _v(r, "ROFST.MOD.3", "EGY", 2024) - _v(r, "ROFST.3.CP", "EGY", 2024)),
    (100, "SCHBSP.1.WCOMPUT(2024) - SCHBSP.1.WCOMPUT(2010)", 2,
     lambda r: _v(r, "SCHBSP.1.WCOMPUT", "EGY", 2024) - _v(r, "SCHBSP.1.WCOMPUT", "EGY", 2010)),
    (101, "SCHBSP.1.WINTERN(2023) - SCHBSP.1.WINTERN(2019)", 1,
     lambda r: _v(r, "SCHBSP.1.WINTERN", "EGY", 2023) - _v(r, "SCHBSP.1.WINTERN", "EGY", 2019)),
    (102, "SCHBSP.1.WCOMPUT(2024) - SCHBSP.1.WINTERN(2024)", 2,
     lambda r: _v(r, "SCHBSP.1.WCOMPUT", "EGY", 2024) - _v(r, "SCHBSP.1.WINTERN", "EGY", 2024)),
    (104, "100 - SCHBSP.1.WINTERN(EGY,2024)", 2, lambda r: 100 - _v(r, "SCHBSP.1.WINTERN", "EGY", 2024)),
    (105, "(80 - SCHBSP.1.WINTERN(2024)) / 6", 3, lambda r: (80 - _v(r, "SCHBSP.1.WINTERN", "EGY", 2024)) / 6),
]


def numbers_in(text):
    out = []
    for m in re.finditer(r"[\u2212-]?\d[\d,]*\.?\d*", text):
        t = m.group(0).replace(",", "").replace("\u2212", "-")
        try:
            out.append(float(t))
        except ValueError:
            pass
    return out


def check_derived(html, raw):
    cards = {}
    for m in re.finditer(r'<section class="ana" id="a(\d+)".*?</section>', html, re.S):
        txt = re.sub(r"<[^>]+>", " ", m.group(0))
        cards[int(m.group(1))] = htmllib.unescape(txt)
    results, ok = [], 0
    print("\n%-6s %-46s %14s %s" % ("card", "recomputed from the raw rows", "value", "verdict"))
    for n, label, dec, fn in DERIVED:
        try:
            exp = fn(raw)
        except Exception as e:                      # noqa: BLE001
            exp = None
            label = label + " (%s)" % e
        tol = 0.5 * (10 ** -dec) + 1e-9
        found = exp is not None and n in cards and any(abs(x - exp) <= tol for x in numbers_in(cards[n]))
        ok += 1 if found else 0
        results.append({"card": n, "figure": label, "expected": exp, "decimals": dec, "pass": bool(found)})
        print("%-6d %-46s %14s  %s" % (n, label, ("%.6f" % exp) if exp is not None else "—", "PASS" if found else "FAIL"))
    return ok, results


def main():
    snap = json.load(open(SNAP, encoding="utf-8"))
    dec = {i["code"]: i["dec"] for i in snap["meta"]["indicators"]}
    cty_order = [c["code"] for c in snap["meta"]["countries"]]
    raw = read_raw()

    cache, results = {}, []
    ok = 0
    print("%-18s %-4s %-5s %14s %14s %14s  %s" % ("indicator", "cty", "year", "raw csv", "app rendered", "difference", "verdict"))
    for code, cty, year in PICKS:
        if code not in cache:
            cache[code] = dom(APP + "?lang=en#series/" + code)
        shown = series_cell(cache[code], year, cty_order.index(cty) + 1)
        stored = raw.get((code, cty, year))
        d = dec.get(code, 1)
        tol = 0.5 * (10 ** -d) + 1e-9
        good = stored is not None and shown is not None and abs(stored - shown) <= tol
        ok += 1 if good else 0
        results.append({"code": code, "country": cty, "year": year, "raw_csv": stored,
                        "app_rendered": shown, "decimals": d, "pass": bool(good)})
        print("%-18s %-4s %-5d %14s %14s %14s  %s" % (
            code, cty, year,
            ("%.6f" % stored) if stored is not None else "—",
            ("%.6f" % shown) if shown is not None else "—",
            ("%.6f" % (stored - shown)) if (stored is not None and shown is not None) else "—",
            "PASS" if good else "FAIL"))

    print("\nraw CSV vs rendered page: %d / %d figures match" % (ok, len(PICKS)))

    # live API cross-check
    api_results, api_ok = [], 0
    print("\n%-18s %-4s %-5s %14s %14s  %s" % ("indicator", "cty", "year", "live API", "raw csv", "verdict"))
    for code, cty, year in API_PICKS:
        try:
            fresh, url = api_value(code, cty, year)
        except Exception as e:                     # noqa: BLE001
            fresh, url = None, "error: %s" % e
        stored = raw.get((code, cty, year))
        good = fresh is not None and stored is not None and abs(fresh - stored) < 0.0006
        api_ok += 1 if good else 0
        api_results.append({"code": code, "country": cty, "year": year, "api": fresh,
                            "raw_csv": stored, "url": url, "pass": bool(good)})
        print("%-18s %-4s %-5d %14s %14s  %s" % (
            code, cty, year,
            ("%.6f" % fresh) if fresh is not None else "—",
            ("%.6f" % stored) if stored is not None else "—",
            "PASS" if good else "FAIL"))
    print("live API vs raw extract: %d / %d figures match" % (api_ok, len(API_PICKS)))

    analyses_html = dom(APP + "?lang=en#analyses")
    der_ok, der_results = check_derived(analyses_html, raw)
    print("derived analysis figures: %d / %d match the rendered cards" % (der_ok, len(DERIVED)))

    problems, rep = scan_render()
    print("\nrender scan:", "clean" if not problems else "; ".join(problems))
    if rep:
        print("self-test counts:", rep["counts"])

    payload = {
        "checked_at": datetime.datetime.utcnow().replace(microsecond=0).isoformat() + "Z",
        "raw_vs_rendered": {"passed": ok, "total": len(PICKS), "results": results},
        "api_vs_raw": {"passed": api_ok, "total": len(API_PICKS), "results": api_results},
        "derived_vs_rendered": {"passed": der_ok, "total": len(DERIVED), "results": der_results},
        "render_scan": {"problems": problems, "selftest": rep},
    }
    json.dump(payload, open(OUT, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    allgood = ok == len(PICKS) and api_ok == len(API_PICKS) and der_ok == len(DERIVED) and not problems
    print("\nOVERALL:", "PASS" if allgood else "FAIL")
    return 0 if allgood else 1


if __name__ == "__main__":
    sys.exit(main())
