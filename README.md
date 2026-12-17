# Salegine Arabic routing benchmark

Can a reference code change a support queue? Compare language labels offline with 48 deliberately selected fictional cases across eight sectors. No packages, accounts or customer messages needed. Use Node.js 22 or 24. From this directory:

    node test.mjs
    node benchmark.mjs
    node benchmark.mjs --inputs

The default baseline counts Arabic and Latin Unicode letters, ignoring punctuation and digits. A tie returns none. This is intentionally different from the conversation rule in the earlier study, which keeps the opening language. Neither is a classifier for dialect, fluency or language comprehension.

## Score your detector

Run your detector separately on each string in the JSON matrix from --inputs. Preserve order. Pipe a JSON array of 48 arrays of eight language tags into node benchmark.mjs --score. Use "none" for abstentions. Primary language subtags are compared case insensitively, so ar-AE matches ar. Unknown tags and abstentions count as misses. Missing rows are rejected. Use only the included fictional examples.

On macOS with Swift and NaturalLanguage:

    swift recognize.swift | node benchmark.mjs --score

| Column | Intended language | Matches in the original macOS 27.0.1 run |
| --- | --- | ---: |
| Arabic correction alone | ar | 47 |
| With 2026-77 | ar | 47 |
| With case reference | ar | 27 |
| With RESERVATION-77 | ar | 6 |
| English opening | en | 46 |
| Arabic opening | ar | 48 |
| English opening with reference | en | 44 |
| Arabic opening with reference | ar | 45 |

Each denominator is 48. Both openings must match for a pair to pass. A pair can lose or gain a match after adding references. The original run had 46 passing pairs before and 41 after, six lost and one gained. Misses use one-based row numbers in cases.json. Changes in operating system or recognizer may affect results.

The target is intended service language, not a linguistic judgement about the mixed string. Some place names are ambiguous. Repeated strings and related variations are not independent observations. AI assisted with examples and text. Do not estimate industry failure rates from this set.

Source and citation: Shiyas Tharayil, Salegine, [Arabic language identification](https://salegine.com/research.html#arabic-ai), 16 December 2026. [Study data](https://salegine.com/assets/lab-studies-v1.json).

## License

The code, documentation and fictional case fixtures in this repository are available under the [MIT License](LICENSE). Apple frameworks are not included.
