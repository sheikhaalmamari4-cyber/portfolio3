// One-off script: renders two procedural SVG forest scenes to JPEG placeholders
// for public/images/bg-jungle-path.jpg and public/images/bg-sunlit-clearing.jpg.
// Replace these files with real photography whenever it's available — the
// components only care about the filenames, not how they were produced.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const W = 2400;
const H = 1600;

function leaf(cx, cy, w, h, rot, fill, opacity = 1) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${h}" fill="${fill}" opacity="${opacity}" transform="rotate(${rot} ${cx} ${cy})" />`;
}

function trunk(x, topY, bottomY, width, fill) {
  const topW = width * 0.35;
  return `<path d="M ${x - width / 2} ${bottomY} C ${x - width / 2} ${bottomY - (bottomY - topY) * 0.6}, ${x - topW} ${topY + (bottomY - topY) * 0.3}, ${x - topW / 2} ${topY} L ${x + topW / 2} ${topY} C ${x + topW} ${topY + (bottomY - topY) * 0.3}, ${x + width / 2} ${bottomY - (bottomY - topY) * 0.6}, ${x + width / 2} ${bottomY} Z" fill="${fill}" />`;
}

function firefly(cx, cy, r, color) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" filter="url(#glow)" />`;
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------------------------------------------------------------------------
// Image 1: bg-jungle-path.jpg — dense, misty jungle path, mossy and shadowed,
// canopy closing overhead with a sliver of light at the vanishing point.
// ---------------------------------------------------------------------------
function jungleSVG() {
  const rand = seededRandom(11);
  let foliage = "";
  const greens = ["#13361f", "#1c4a28", "#234f2c", "#0d2818", "#2c5c33"];
  for (let i = 0; i < 90; i++) {
    const side = rand() < 0.5 ? -1 : 1;
    const cx = W / 2 + side * (rand() * W * 0.55 + W * 0.02);
    const cy = rand() * H;
    const depth = Math.abs(cx - W / 2) / (W / 2); // 0 center -> 1 edge
    const size = 40 + rand() * 140 * (0.4 + depth);
    foliage += leaf(
      cx,
      cy,
      size,
      size * (0.45 + rand() * 0.3),
      rand() * 360,
      greens[Math.floor(rand() * greens.length)],
      0.35 + rand() * 0.45 * (0.5 + depth * 0.5)
    );
  }

  let trunks = "";
  for (let i = 0; i < 7; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const spread = (Math.floor(i / 2) + 1) / 4;
    const x = W / 2 + side * spread * W * 0.62;
    const width = 60 + spread * 140;
    trunks += trunk(x, H * 0.05, H * 1.02, width, "#0a1f13");
  }

  let vines = "";
  for (let i = 0; i < 10; i++) {
    const x = rand() * W;
    const y0 = -20;
    const sway = 60 + rand() * 120;
    const len = H * (0.35 + rand() * 0.5);
    vines += `<path d="M ${x} ${y0} C ${x + sway} ${len * 0.3}, ${x - sway} ${len * 0.6}, ${x + sway * 0.4} ${len}" stroke="#16351f" stroke-width="${3 + rand() * 6}" fill="none" opacity="0.55" />`;
  }

  let dust = "";
  for (let i = 0; i < 30; i++) {
    dust += firefly(
      W * 0.5 + (rand() - 0.5) * W * 0.5,
      H * 0.2 + rand() * H * 0.6,
      1 + rand() * 2.2,
      "rgba(230,240,200,0.55)"
    );
  }

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="skyGap" cx="50%" cy="8%" r="55%">
        <stop offset="0%" stop-color="#dcefc4" stop-opacity="0.95" />
        <stop offset="18%" stop-color="#a9d18d" stop-opacity="0.55" />
        <stop offset="45%" stop-color="#2f5233" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#08170e" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="canopyTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05130b" />
        <stop offset="100%" stop-color="#05130b" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="pathGlow" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stop-color="#cfe8b0" stop-opacity="0.5" />
        <stop offset="35%" stop-color="#3c6b3f" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#040e08" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0a1f13" stop-opacity="0" />
        <stop offset="60%" stop-color="#0a1f13" stop-opacity="0.7" />
        <stop offset="100%" stop-color="#050f09" />
      </linearGradient>
      <linearGradient id="vignette" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#020a05" stop-opacity="0.85" />
        <stop offset="18%" stop-color="#020a05" stop-opacity="0" />
        <stop offset="82%" stop-color="#020a05" stop-opacity="0" />
        <stop offset="100%" stop-color="#020a05" stop-opacity="0.85" />
      </linearGradient>
      <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge>
          <feMergeNode in="b" /><feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="#0a2013" />
    <rect width="${W}" height="${H}" fill="url(#pathGlow)" />
    <g filter="url(#soft)">${foliage}</g>
    ${vines}
    ${trunks}
    <rect width="${W}" height="${H}" fill="url(#skyGap)" />
    <path d="M ${W * 0.32} ${H} C ${W * 0.4} ${H * 0.55}, ${W * 0.46} ${H * 0.3}, ${W * 0.5} ${H * 0.02} L ${W * 0.5} ${H * 0.02} C ${W * 0.54} ${H * 0.3}, ${W * 0.6} ${H * 0.55}, ${W * 0.68} ${H}" fill="none" />
    <path d="M ${W * 0.4} ${H} C ${W * 0.45} ${H * 0.62}, ${W * 0.48} ${H * 0.35}, ${W * 0.5} ${H * 0.1} C ${W * 0.52} ${H * 0.35}, ${W * 0.55} ${H * 0.62}, ${W * 0.6} ${H}" fill="#f4f1de" opacity="0.06" />
    ${dust}
    <rect width="${W}" height="${H}" fill="url(#ground)" />
    <rect width="${W}" height="${H}" fill="url(#vignette)" />
  </svg>`;
}

// ---------------------------------------------------------------------------
// Image 2: bg-sunlit-clearing.jpg — bright clearing, twin light shafts, mist,
// a small waterfall at the base, warm glow, distant silhouettes of birds.
// ---------------------------------------------------------------------------
function clearingSVG() {
  const rand = seededRandom(42);
  let foliage = "";
  const greens = ["#274d2a", "#356b38", "#1c3d20", "#4c7a3f", "#6a9150"];
  for (let i = 0; i < 80; i++) {
    const side = rand() < 0.5 ? -1 : 1;
    const cx = W / 2 + side * (rand() * W * 0.58 + W * 0.02);
    const cy = rand() * H;
    const depth = Math.abs(cx - W / 2) / (W / 2);
    const size = 40 + rand() * 130 * (0.4 + depth);
    foliage += leaf(
      cx,
      cy,
      size,
      size * (0.45 + rand() * 0.3),
      rand() * 360,
      greens[Math.floor(rand() * greens.length)],
      0.3 + rand() * 0.4 * (0.5 + depth * 0.5)
    );
  }

  let birds = "";
  const birdSpots = [
    [0.42, 0.28], [0.47, 0.35], [0.58, 0.22], [0.3, 0.55], [0.63, 0.5], [0.52, 0.62],
  ];
  for (const [bx, by] of birdSpots) {
    const x = W * bx;
    const y = H * by;
    const s = 10 + rand() * 8;
    birds += `<path d="M ${x - s} ${y} Q ${x - s / 2} ${y - s}, ${x} ${y} Q ${x + s / 2} ${y - s}, ${x + s} ${y}" stroke="#1a1207" stroke-width="3" fill="none" opacity="0.5" />`;
  }

  let dust = "";
  for (let i = 0; i < 55; i++) {
    dust += firefly(
      W * 0.5 + (rand() - 0.5) * W * 0.75,
      H * 0.15 + rand() * H * 0.75,
      1 + rand() * 2.6,
      rand() < 0.5 ? "rgba(255,244,214,0.85)" : "rgba(255,214,140,0.7)"
    );
  }

  return `
  <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sun" cx="50%" cy="4%" r="65%">
        <stop offset="0%" stop-color="#fff8e2" stop-opacity="1" />
        <stop offset="12%" stop-color="#ffe9ad" stop-opacity="0.85" />
        <stop offset="35%" stop-color="#cfe6a0" stop-opacity="0.4" />
        <stop offset="65%" stop-color="#3f6b3a" stop-opacity="0.15" />
        <stop offset="100%" stop-color="#0c2013" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fffaf0" stop-opacity="0.95" />
        <stop offset="55%" stop-color="#fdf0c9" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#fdf0c9" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="ground2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0e2414" stop-opacity="0" />
        <stop offset="55%" stop-color="#0e2414" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#081a0f" stop-opacity="0.92" />
      </linearGradient>
      <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bcd8c9" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#284a34" stop-opacity="0.9" />
      </linearGradient>
      <linearGradient id="vignette2" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#020a05" stop-opacity="0.75" />
        <stop offset="20%" stop-color="#020a05" stop-opacity="0" />
        <stop offset="80%" stop-color="#020a05" stop-opacity="0" />
        <stop offset="100%" stop-color="#020a05" stop-opacity="0.75" />
      </linearGradient>
      <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge>
          <feMergeNode in="b" /><feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="12" />
      </filter>
      <filter id="softer" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="22" />
      </filter>
    </defs>

    <rect width="${W}" height="${H}" fill="#12281a" />
    <rect width="${W}" height="${H}" fill="url(#sun)" />
    <g filter="url(#soft)">${foliage}</g>

    <g filter="url(#softer)" opacity="0.9">
      <path d="M ${W * 0.42} 0 L ${W * 0.47} 0 L ${W * 0.44} ${H} L ${W * 0.36} ${H} Z" fill="url(#shaft)" />
      <path d="M ${W * 0.53} 0 L ${W * 0.58} 0 L ${W * 0.66} ${H} L ${W * 0.55} ${H} Z" fill="url(#shaft)" />
    </g>

    ${birds}
    ${dust}

    <path d="M ${W * 0.46} ${H * 0.55} C ${W * 0.455} ${H * 0.68}, ${W * 0.45} ${H * 0.8}, ${W * 0.44} ${H} L ${W * 0.5} ${H} C ${W * 0.49} ${H * 0.8}, ${W * 0.487} ${H * 0.68}, ${W * 0.485} ${H * 0.55} Z" fill="url(#pool)" opacity="0.6" />
    <ellipse cx="${W * 0.47}" cy="${H * 0.97}" rx="${W * 0.09}" ry="${H * 0.035}" fill="url(#pool)" opacity="0.7" />

    <rect width="${W}" height="${H}" fill="url(#ground2)" />
    <rect width="${W}" height="${H}" fill="url(#vignette2)" />
  </svg>`;
}

const imagesDir = fileURLToPath(new URL("../public/images/", import.meta.url));
await mkdir(imagesDir, { recursive: true });

await sharp(Buffer.from(jungleSVG()))
  .jpeg({ quality: 88 })
  .toFile(imagesDir + "bg-jungle-path.jpg");

await sharp(Buffer.from(clearingSVG()))
  .jpeg({ quality: 88 })
  .toFile(imagesDir + "bg-sunlit-clearing.jpg");

console.log("Generated placeholder images in public/images/");
