# Girare un reel dentro il gioco
1. Dalla cartella del progetto: `python3 -m http.server 8123`
2. Prova (solo fotogrammi ai secondi indicati): `node rec.mjs 9402 r1.js p1 4 8 20`
3. Finale: `node rec.mjs 9402 r1.js f1`, poi `bash fin.sh 1 uscita.mp4` (per il reel 1 serve prima `node rec.mjs 9401 old.js old`)

`stage.js` contiene testi, regia e comandi delle scene; `v.js` l'orologio virtuale. Se il gioco è cambiato, cancella la cartella `p9402` (memoria del browser).
