// Écrit les icônes PNG de l'app (écran d'accueil iPhone et Android) à partir du symbole du logo.
// iOS n'accepte pas d'icône SVG : sans PNG, il affiche la première lettre du nom.
// À relancer à la main si le logo change : node scripts/build-icons.mjs
import sharp from "sharp";

const COTE = 512;
// Le symbole (tracé et soleil) tient dans 128 × 224 autour de (144, 128). Agrandi ×1,4, il reste
// dans le cercle de sécurité des icônes « maskable » (80 % du côté) et laisse de la marge aux coins arrondis d'iOS.
const ECHELLE = 1.4;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COTE} ${COTE}">
  <rect width="${COTE}" height="${COTE}" fill="#ffffff"/>
  <g transform="translate(${COTE / 2} ${COTE / 2}) scale(${ECHELLE}) translate(-144 -128)">
    <path d="M96 224 C96 160 176 168 176 112" fill="none" stroke="#0b6e3c" stroke-width="32" stroke-linecap="round"/>
    <circle cx="176" cy="48" r="32" fill="#f2b400"/>
  </g>
</svg>`;

const SORTIES = [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
];

for (const [nom, taille] of SORTIES) {
  await sharp(Buffer.from(svg)).resize(taille, taille).png().toFile(new URL(`../public/${nom}`, import.meta.url).pathname);
  console.log(`public/${nom} · ${taille} px`);
}
