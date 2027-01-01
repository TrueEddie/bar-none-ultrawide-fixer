// Builds branding/social-preview.png (1280x640). Run from the repo root:
//   node branding/render-social.mjs
import { readFileSync } from "node:fs";
import sharp from "sharp";

const dataUrl = (p) => `data:image/png;base64,${readFileSync(p).toString("base64")}`;
const logo = dataUrl("public/logo.png");
const gameIcon = dataUrl("branding/inside-icon.png");

const text = (x, y, size, fill, value, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${value}</text>`;
const box = (x, y, w, h, fill, r = 8, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const mid = 'text-anchor="middle"';
const bold = 'font-weight="700"';
const semi = 'font-weight="600"';
const mono = `font-family="Consolas, monospace" font-weight="700" text-anchor="middle"`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" font-family="Segoe UI, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1f1c4d"/><stop offset="1" stop-color="#1a191e"/>
    </linearGradient>
    <linearGradient id="head" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1e1b4b"/><stop offset="1" stop-color="#615fff"/>
    </linearGradient>
    <clipPath id="card"><rect x="711" y="69" width="479" height="502" rx="16"/></clipPath>
  </defs>
  <rect width="1280" height="640" fill="url(#bg)"/>
  <rect width="10" height="640" fill="#615fff"/>

  <image x="81" y="151" width="109" height="109" href="${logo}"/>
  ${text(230, 227, 60, "#fff", "Bar None", bold)}
  ${text(87, 327, 32, "#a3b3ff", "Ultrawide Black Bar Remover")}
  ${text(86, 388, 25, "#d4d4d8", "Remove the black bars games show on")}
  ${text(86, 424, 25, "#d4d4d8", "ultrawide monitors. Patches .exe and .dll.")}
  ${text(86, 475, 25, "#d4d4d8", "Free, portable, one click - always backs up first.")}
  ${text(86, 561, 21, "#9f9fa9", "github.com/TrueEddie/bar-none-ultrawide-fixer", 'font-family="Consolas, monospace"')}

  <g clip-path="url(#card)">
    ${box(711, 69, 479, 502, "#18181b", 0)}
    ${box(711, 69, 479, 155, "url(#head)", 0)}
  </g>
  ${box(711, 69, 479, 502, "none", 16, 'stroke="#71717b"')}
  <path d="M727 87h19M727 93h19M727 99h19M1115 93h19M1156 85l16 16M1172 85l-16 16" stroke="#fff" stroke-width="2.5" fill="none"/>
  <image x="736" y="119" width="80" height="80" href="${logo}"/>
  ${text(831, 158, 29, "#fff", "Bar None", bold)}
  ${text(831, 186, 18, "#d4d4d8", "Ultrawide black bar remover", semi)}

  ${box(736, 259, 277, 52, "#000")}
  <image x="746" y="268" width="34" height="34" href="${gameIcon}"/>
  ${text(791, 282, 17, "#fff", "Inside", semi)}
  ${text(791, 302, 14, "#9f9fa9", "Assembly-CSharp-firstpass.dll")}
  ${box(1023, 259, 141, 52, "#27272a")}
  ${text(1039, 292, 19, "#e4e4e7", "Search", semi)}
  <path d="M1130 281l9 9 9-9" stroke="#e4e4e7" stroke-width="2.5" fill="none"/>

  ${box(736, 336, 428, 72, "#27272a")}
  ${text(788, 367, 17, "#d4d4d8", "Target", `${semi} ${mid}`)}
  ${text(788, 391, 17, "#d4d4d8", "Resolution", `${semi} ${mid}`)}
  ${box(850, 346, 96, 52, "#09090b", 8, 'stroke="#52525c"')}
  ${text(898, 379, 19, "#fff", "5120", `${bold} ${mid}`)}
  ${text(962, 378, 18, "#9f9fa9", "×", mid)}
  ${box(978, 346, 96, 52, "#09090b", 8, 'stroke="#52525c"')}
  ${text(1026, 379, 19, "#fff", "2160", `${bold} ${mid}`)}
  ${text(1124, 379, 17, "#7c86ff", "Detect", `${semi} ${mid}`)}

  ${box(736, 433, 126, 35, "#27272a", 6)}
  ${text(799, 456, 16, "#e4e4e7", "39 8E E3 3F", mono)}
  <path d="M942 450h16M951 443l7 7-7 7" stroke="#9f9fa9" stroke-width="2" fill="none"/>
  ${box(1038, 433, 126, 35, "#28284a", 6)}
  ${text(1101, 456, 16, "#c6d2ff", "26 B4 17 40", mono)}

  ${box(736, 493, 130, 52, "none", 8, 'stroke="#3f3f46"')}
  ${text(801, 526, 18, "#9f9fa9", "Restore", `${semi} ${mid}`)}
  ${box(876, 493, 288, 52, "#615fff")}
  ${text(1020, 526, 18, "#fff", "Patch File", `${semi} ${mid}`)}
</svg>`;

const meta = await sharp(Buffer.from(svg)).png().toFile("branding/social-preview.png");
console.log(`social-preview.png written: ${meta.width}x${meta.height}`);
