import * as THREE from 'three';

export interface PBRSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const cache = new Map<string, PBRSet>();

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor: boolean
) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(w = 512, h = 512) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Warm sunlit lime plaster wall texture for the studio room.
 */
export function getPlasterTextures(repeatX = 2.4, repeatY = 1.4): PBRSet {
  const key = `plaster-${repeatX}-${repeatY}`;
  if (cache.has(key)) return cache.get(key)!;

  const size = 512;
  const col = makeCanvas(size, size);
  const bump = makeCanvas(size, size);
  const rough = makeCanvas(size, size);

  const cc = col.getContext('2d')!;
  const bc = bump.getContext('2d')!;
  const rc = rough.getContext('2d')!;
  const rng = mulberry32(1042);

  cc.fillStyle = '#EAE1D4';
  cc.fillRect(0, 0, size, size);
  bc.fillStyle = '#808080';
  bc.fillRect(0, 0, size, size);
  rc.fillStyle = '#CCCCCC';
  rc.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 14 + rng() * 55;
    const shade = (rng() - 0.5) * 18;
    const g = cc.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, `rgba(${228 + shade}, ${217 + shade}, ${200 + shade}, 0.14)`);
    g.addColorStop(1, `rgba(${228 + shade}, ${217 + shade}, ${200 + shade}, 0)`);
    cc.fillStyle = g;
    cc.beginPath();
    cc.arc(x, y, r, 0, Math.PI * 2);
    cc.fill();

    const bv = Math.floor(110 + rng() * 36);
    bc.fillStyle = `rgba(${bv},${bv},${bv},0.15)`;
    bc.beginPath();
    bc.arc(x, y, r * 0.65, 0, Math.PI * 2);
    bc.fill();
  }

  for (let i = 0; i < 4200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = rng() > 0.5 ? 255 : 150;
    cc.fillStyle = `rgba(${v},${v - 8},${v - 16},0.05)`;
    cc.fillRect(x, y, 2, 2);
    const rv = Math.floor(185 + rng() * 45);
    rc.fillStyle = `rgba(${rv},${rv},${rv},0.25)`;
    rc.fillRect(x, y, 3, 3);
  }

  const set = {
    map: finalizeTexture(col, repeatX, repeatY, true),
    bumpMap: finalizeTexture(bump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(rough, repeatX, repeatY, false),
  };
  cache.set(key, set);
  return set;
}

/**
 * Warm architectural oak desk wood grain PBR texture.
 */
export function getOakWoodTextures(repeatX = 2, repeatY = 1): PBRSet {
  const key = `oak-${repeatX}-${repeatY}`;
  if (cache.has(key)) return cache.get(key)!;

  const size = 512;
  const col = makeCanvas(size, size);
  const bump = makeCanvas(size, size);
  const rough = makeCanvas(size, size);
  const cc = col.getContext('2d')!;
  const bc = bump.getContext('2d')!;
  const rc = rough.getContext('2d')!;
  const rng = mulberry32(7731);

  cc.fillStyle = '#9C734B';
  cc.fillRect(0, 0, size, size);
  bc.fillStyle = '#808080';
  bc.fillRect(0, 0, size, size);
  rc.fillStyle = '#929292';
  rc.fillRect(0, 0, size, size);

  for (let i = 0; i < 240; i++) {
    const y = rng() * size;
    const h = 1 + rng() * 4;
    const shade = (rng() - 0.5) * 38;
    cc.fillStyle = `rgba(${148 + shade}, ${106 + shade * 0.8}, ${68 + shade * 0.6}, 0.36)`;
    cc.fillRect(0, y, size, h);

    const bv = Math.floor(110 + rng() * 35);
    bc.fillStyle = `rgba(${bv},${bv},${bv},0.28)`;
    bc.fillRect(0, y, size, h);

    const rv = Math.floor(115 + rng() * 55);
    rc.fillStyle = `rgba(${rv},${rv},${rv},0.22)`;
    rc.fillRect(0, y, size, h);
  }

  const set = {
    map: finalizeTexture(col, repeatX, repeatY, true),
    bumpMap: finalizeTexture(bump, repeatX, repeatY, false),
    roughnessMap: finalizeTexture(rough, repeatX, repeatY, false),
  };
  cache.set(key, set);
  return set;
}

/**
 * Generates an ultra-crisp dark minimalist laptop screen texture for the Hero 3D scene.
 */
export function drawLaptopScreenCanvas(
  canvas: HTMLCanvasElement,
  typedText: string,
  activeChip: string
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  // Reset alignment explicitly every draw frame
  ctx.textAlign = 'left';

  // Deep forest background gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#091411');
  bg.addColorStop(0.55, '#0F1F1B');
  bg.addColorStop(1, '#122621');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle contour grid glow
  ctx.strokeStyle = 'rgba(232, 106, 51, 0.09)';
  ctx.lineWidth = 1.5;
  for (let r = 110; r < 520; r += 70) {
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.52, r * 1.45, r * 0.65, -0.06, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Top bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, w, 54);
  ctx.fillStyle = '#E86A33';
  ctx.beginPath();
  ctx.arc(36, 27, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F8F6F1';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('WORLD BUILDING · ONGOLE, AP', 56, 34);

  // Center Heading
  ctx.textAlign = 'center';
  ctx.fillStyle = '#98ABA5';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText('IT · SOFTWARE · DIGITAL MARKETING', w / 2, 165);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 58px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('What are we building?', w / 2, 232);

  // Search bar pill
  const barX = 110;
  const barY = 278;
  const barW = w - 220;
  const barH = 84;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.strokeStyle = 'rgba(232, 106, 51, 0.72)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, barH, 42);
  ctx.fill();
  ctx.stroke();

  // Search text
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
  const display = typedText || 'Website, App, or Custom CRM...';
  ctx.fillText(display + '|', barX + 36, barY + 51);

  // Submit pill inside search bar
  ctx.fillStyle = '#E86A33';
  ctx.beginPath();
  ctx.roundRect(barX + barW - 170, barY + 14, 154, 56, 28);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Explore →', barX + barW - 93, barY + 49);

  // Quick-select chips row
  const chips = ['Digital Marketing', 'SEO', 'Website Dev', 'App Dev', 'Custom Software'];
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  const totalW =
    chips.reduce((sum, ch) => sum + ctx.measureText(ch).width + 32, 0) + (chips.length - 1) * 12;
  let cx = (w - totalW) / 2;
  const cy = 408;

  for (const chip of chips) {
    const tw = ctx.measureText(chip).width + 32;
    const active = chip === activeChip;
    ctx.fillStyle = active ? '#E86A33' : 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = active ? '#E86A33' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx, cy, tw, 44, 22);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(chip, cx + tw / 2, cy + 28);
    cx += tw + 12;
  }

  // Mini spec footer row
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(248, 246, 241, 0.55)';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('NEXT.JS  ·  ANDROID & IOS  ·  CUSTOM CRM  ·  SEO & ADS', w / 2, h - 54);
}
