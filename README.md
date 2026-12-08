# Tidsstegen

Statisk webbapp: förr, nu och sedan. Historia åk 1–3. Byggd för iPad och touch, fungerar helt utan
ljud. Allt ritas i kod – inga bildfiler, inga externa resurser utom kottens kodsnutt.

- `public/index.html`, `public/styles.css`, `public/app.js`, `public/data.js` – appen
- `public/ljud/` – förrenderade mp3 (röst: omni) + `lines.js`/`rosten.js`; ingen talsyntes
- `mp3.py` – genererar mp3 för varje replik i `data.js`
- `gor_ikon.py` – ikoner, favicon och og.png (motiv: tidslinje med tre steg)
- `verify.cjs` – kontrollerar data, ordning, Lgr22-citat och röstfiler

Publicerad på https://tidsstegen.shipholm.dev (Shipholm bygger `main`).
