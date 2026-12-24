# REFILL OF THE DEAD

Sparatutto voxel nel browser (telefono e computer). Online: https://aliosaaaa.github.io/Gioco-fast-food/

- `index.html` pagina, menu e HUD. `game.js` è generato: non modificarlo a mano.
- `src/` sorgenti: `engine` (voxel, luce, effetti), `world` (scenario e percorsi), `zombies`, `weapons`, `audio`, `game` (regole, negozio, comandi).
- Per rigenerare: `npm i --no-save three@0.169.0 esbuild && ./build.sh`
- `classic/` è la versione precedente (V5), usata anche come ripiego senza 3D.
- Ogni partita parte da zero: solo pistola, niente monete né diamanti (restano solo record e nome). 12 armi (`src/weapons.js`), 6 potenziamenti diversi per arma, 27 extra che non si ripetono (`PERKS` in `src/game.js`).
- Botte di refill a tempo: `kegSpawn`/`kegTick` in `src/game.js`. Lo Slurp oltre 100 diventa monete, 1 per ogni 1%.
- `strumenti/reel/` gira video verticali dentro il gioco.
- Link sfida: `?s=PUNTI&n=NOME`. Salvataggi solo sul dispositivo (localStorage, prefisso `rotd6_`).
