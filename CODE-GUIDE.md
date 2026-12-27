# Code guide — تعليم مصر والعالم / Egypt and the world: education

This file explains every part of the project: what each file does, the data
shape, how the single HTML file is assembled, and how to change it without
breaking the guarantees (no invented numbers, gaps stay gaps, every figure
names its indicator and year).

## 1. Files at a glance

| File | What it is |
|---|---|
| `UIS-Education.html` | The delivered app: one file, no network, data inside |
| `build/shell.html` | HTML skeleton + all CSS. Holds two placeholders: `/*__DATA__*/` and `/*__APPJS__*/` |
| `build/js/01-core.js` | Reads the embedded JSON, language, number formatting, series access, SVG charts, explanation renderer |
| `build/js/02-shell.js` | Tabs, header, routing, and the overview / series / comparison screens |
| `build/js/03-views.js` | Simulation screen and the sources-and-method screen |
| `build/js/04-engine.js` | Analyses engine (`sec()`, `ana()`, cards, search), CSV builders, event wiring, self-test, boot |
| `build/ana/00-helpers.js` | Small shared helpers for the analyses (pp, dirWord, countryTable, changeTable …) and `simBlock`, the simulation block the analysis cards use |
| `build/ana/10-completion.js` … `60-cross.js` | The analyses, sections 1–6 (99 analyses) |
| `build/ana/70-infra.js` | Section 7, school infrastructure (analyses 100–105) |
| `build/build.py` | Concatenates shell + js + ana + snapshot into `app/UIS-Education.html` |
| `build_snapshot.py` | Reads the official bulk CSV and writes `data/snapshot.json` + `data/raw_uis_extract.csv` |
| `verify.py` | Independent verification: raw recompute (45 figures), derived-figure check on the analysis cards (21 figures), live API check (8), render scan |
| `data/snapshot.json` | The snapshot embedded in the app |
| `data/raw_uis_extract.csv` | The publisher's rows for the chosen indicators and countries, verbatim |
| `data/verification.json` | The last verification result |

## 2. The data shape

`data/snapshot.json`:

```
{
  "meta": {
    "app_ar", "app_en", "publisher_ar", "publisher_en", "dataset_ar", "dataset_en",
    "release", "release_date", "data_extracted", "retrieved_utc",
    "api", "portal", "bulk_url", "bulk_file", "licence", "licence_ar", "licence_en",
    "indicators": [ {code, ar, en, unit_ar, unit_en, dec, theme, src_name,
                     y0, y1, note_ar, note_en, n_values, n_countries} ],
    "countries":  [ {code, ar, en} ],
    "excluded":   [ {code, country, year, value, magnitude, reason_ar, reason_en} ]
  },
  "series": { "<indicator code>": { "<ISO3>": { "<year>": <number> } } },
  "flags":  { "<indicator code>": { "<ISO3>": { "<year>": "LOWREL|NAT_EST|UIS_EST" } } }
}
```

Rules enforced by `build_snapshot.py` (and nothing else is applied):

- `MAGNITUDE` in `NA`, `SUPP`, `INCLUDED` → the point is **dropped** (a gap).
- `MAGNITUDE = NIL` with value 0 → kept **unless** a true zero is impossible for
  that indicator (everything except out-of-school rates and school-infrastructure
  shares), in which case it is dropped and recorded in `meta.excluded`.
- `QUALIFIER` (`NAT_EST`, `UIS_EST`) and `MAGNITUDE=LOWREL` → kept as a flag.
- A duplicate `(indicator, country, year)` row is a hard error, never resolved silently.
- No rounding, no interpolation, no estimation anywhere.

## 3. How the single file is assembled

`python3 build/build.py`:

1. reads `data/snapshot.json`;
2. reads `build/shell.html`;
3. concatenates `build/js/*.js` in name order into the engine;
4. concatenates `build/ana/*.js` in name order and drops it into the engine at
   `/*__ANALYSES__*/`;
5. replaces `/*__DATA__*/` with the snapshot and `/*__APPJS__*/` with the engine,
   writing `app/UIS-Education.html`.

Everything runs inside one IIFE, so a syntax error in any part stops the whole
app; `node --check` on each part and the self-test catch that.

## 4. Adding an indicator

1. Add a tuple to `INDS` in `build_snapshot.py`: code, Arabic name, English name,
   unit AR/EN, decimals, theme, note AR/EN. Use the code exactly as the Institute
   writes it (e.g. `ROFST.2.CP`). For a breakdown, use the breakdown code — never
   mix a sub-group with its total.
2. Run `python3 build_snapshot.py`. It will refuse duplicates and impossible zeros
   (those are recorded instead).
3. Run `python3 build/build.py` and the self-test (`?selftest=1`).
4. If the new indicator matters, add it to `HEAD` in `build/ana/60-cross.js` and/or
   to `KPI` in `build/js/02-shell.js`.

## 5. Adding an analysis

In the right section file, after the `sec(...)` line for that section:

```js
ana({
  t: ["العنوان بالعربي", "Title in English"],
  s: ["سطر فرعي يقول التحليل بيقيس إيه", "A subtitle saying what the analysis measures"],
  inds: ["CR.3"],                       // indicators it uses, for provenance
  per: ["مثال من الحياة", "An everyday analogy"],   // optional, per-analysis
  why2: ["لماذا يهم", "Why it matters"],            // optional, per-analysis
  run: function () {
    var L = latest("CR.3", "EGY");
    if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: figs([...]) + tbl(...),
      f: "the formula in plain text",
      as: t("الافتراض", "The assumption"),
      cn: t("الخلاصة بالعربي", "The conclusion in English")   // both languages, always
    };
  }
});
```

For a projection analysis, call `simBlock` instead of writing the arithmetic by hand:

```js
run: function () {
  var S = simBlock({ code: "ROFST.3.CP", horizon: 2035, from: 2014,
                     mode: "add",      // "add" = points per year, "mul" = % per year
                     cap: 100,          // optional ceiling
                     target: 15,        // optional, turns on the reverse calculation
                     unit: ["نقطة مئوية في السنة", "percentage points a year"] });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return { html: S.html, as: t(...), cn: t(...) };   // no `f`: the block prints its own formula
}
```

`S.html` holds the base/rate/end figures, a measured-against-projected table, the
caption that separates the two columns, and the formula with the numbers already
substituted; `S.shown`, `S.need`, `S.L`, `S.end` are there for the conclusion.

Rules the analyses follow:

- **Both languages in one `t(ar, en)` call.** A one-argument `t(...)` renders as
  "undefined" in the other language; the render scan in `verify.py` fails on it.
- **Never invent a value.** Use `latest`, `val`, `chg`, `rankAt`, `rankOf`,
  `pearson`, `median`, `coverage`, `pairAt`. If a value is missing, print "—" or a
  note, never a zero.
- **Label projections** as arithmetic and print the formula, with the actual numbers substituted into it (`+ fmt(v, 2) +`), not only the general form.
- **No causal language** from a correlation; say what the coefficient does and
  does not show, and give the number of points.
- **Signed numbers** go through `sgn()` so the minus is the typographic one, and a
  year is printed as an integer (never through `fmt`, which adds a thousands
  separator and turns 2024 into "2,024").

Helpers available inside `run()`: `latest`, `earliest`, `val`, `years`, `chg`,
`coverage`, `rankAt`, `rankOf`, `pairAt`, `pearson`, `median`, `peers`,
`peerMedian`, `figs`, `tbl`, `formula`, `cap`, `concl`, `note`, `figs`, `prov`,
`flagMark`, `fmt`, `pct`, `sgn`, `pp`, `dirWord`, `countryTable`, `changeTable`,
`histRate`, `project`, `safeDiv`, `yearsTo`, `IND`, `CTC`, `iname`, `cname`, `t`.

## 6. Screens and state

`state = { screen, ind, sel, sim: {ind, cty, horizon, rate, target}, anaQ, jump }`.
`#a/<n>` opens the analyses screen at analysis `n`; the simulation screen offers
the 29 indicators in `SIM_INDS`.
Routing uses the hash: `#series/CR.3`, `#a42` for one analysis. Language lives in
`localStorage` (`uis.lang`, `uis.deflang`).

The self-test (`?selftest=1`) walks the six screens in both languages, opens every
explanation, exercises the controls, counts the analyses and appends a
`<pre id="selftest">` block with a JSON report; `verify.py` reads that block.

## 7. Verification

`python3 verify.py`:

1. **Raw recompute** — parses `data/raw_uis_extract.csv` with its own code and
   compares 45 figures with the numbers the rendered page prints (read from the
   series table of a headless Chrome DOM dump).
2. **Derived figures** — recomputes 21 figures that the analysis cards print
   (subtractions, divisions, ratios, sums of raw rows) and looks for each one in
   the rendered card text, so the arithmetic inside the analyses is checked, not
   just the stored values.
3. **Live source** — requests 8 of those figures from the UIS API and compares them
   with the raw extract, so a stale or mistyped snapshot cannot pass.
4. **Render scan** — every screen in both languages for JS errors, NaN/undefined
   and empty screens, plus the self-test report.

Exit code 0 means all four passed. `data/verification.json` keeps the detail.

## 8. Rebuilding from scratch

```
curl -O https://download.uis.unesco.org/bdds/202611/SDG.zip
unzip SDG.zip -d raw            # SDG_DATA_NATIONAL.csv, SDG_LABEL.csv, …
python3 build_snapshot.py       # writes data/snapshot.json + data/raw_uis_extract.csv
python3 build/build.py          # writes app/UIS-Education.html
python3 verify.py               # raw + API + render checks
```
