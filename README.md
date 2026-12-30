# GMT gidas

Interaktyvus 8 klasės gamtos mokslų (biologija, chemija, fizika) mokymosi gidas lietuvių kalba: trys sezonai (M1, M2, M3), greiti kursai, kortelės su kartojimu, testai ir žaidimai. Vienas HTML failas, veikia be serverio; pažanga saugoma naršyklėje.

- `GMT-gidas.html` – sugeneruotas puslapis (atsidaryk naršyklėje).
- `src/app.html` – programos karkasas; `src/data-*.js`, `src/m2-*.js`, `src/m3-*.js` – temos; `src/learn/*.js` – greiti kursai.
- `python3 build.py` – sugeneruoja `GMT-gidas.html`.
- `node tools/validate-learn.js src/learn/<id>.js` – patikrina greito kurso failą.

Svetainė: https://edockus.github.io/gmt8grade/ (`index.html` – ta pati `GMT-gidas.html` kopija, sugeneruojama `build.py`).
