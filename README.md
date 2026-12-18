# Horst Arts & Music 2027: sticker website

Responsive website (desktop + mobiel) voor het fictieve Horst-festival, 06–08.05.2027, Asiat park Vilvoorde.
Achtergrond = enkel 3 gradients (groen, paarsblauw, roodoranje). Alles ervoor is zwart + stickerkleuren.

## Werken
```
npm run build     # src/ + src/data.mjs  ->  docs/
npm run serve     # build + http://localhost:8080
```
- **Inhoud**: `src/data.mjs` (lineup, artiesten, timetable, FAQ, ticketlink). Alles met `TODO` is plaatshouder.
- **Stijl**: `src/style.css`, **gedrag**: `src/main.js`, **pagina's**: `build.mjs`.
- **Stickers**: `src/img/*.webp` (transparant).
- **Secundair font Forma**: zet je licentiebestanden in `src/fonts/` en activeer de `@font-face` bovenaan `style.css`. Tot dan valt de site terug op Hanken Grotesk. Primair: Archivo (variabele breedte).
- `docs/` is de gebouwde site (GitHub Pages: branch `main`, map `/docs`).
