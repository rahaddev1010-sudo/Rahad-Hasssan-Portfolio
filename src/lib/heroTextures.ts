import * as THREE from 'three';

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createBrowserScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  // Background deep navy canvas
  const bg = ctx.createLinearGradient(0, 0, 1024, 680);
  bg.addColorStop(0, '#090F22');
  bg.addColorStop(0.55, '#070C1A');
  bg.addColorStop(1, '#0D1029');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 680);

  // Atmospheric radial glow inside screen
  const glow1 = ctx.createRadialGradient(780, 220, 20, 780, 220, 340);
  glow1.addColorStop(0, 'rgba(96, 157, 251, 0.30)');
  glow1.addColorStop(1, 'rgba(96, 157, 251, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1024, 680);

  const glow2 = ctx.createRadialGradient(260, 520, 20, 260, 520, 300);
  glow2.addColorStop(0, 'rgba(161, 76, 255, 0.22)');
  glow2.addColorStop(1, 'rgba(161, 76, 255, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, 1024, 680);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 64; x < 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 60);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  for (let y = 64; y < 680; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Top browser chrome
  ctx.fillStyle = '#0B1226';
  ctx.fillRect(0, 0, 1024, 58);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.beginPath();
  ctx.moveTo(0, 58);
  ctx.lineTo(1024, 58);
  ctx.stroke();

  // Window dots
  const dotColors = ['#4B5B7D', '#3E4C6C', '#34415E'];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(32 + i * 22, 29, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL bar
  roundedRect(ctx, 290, 14, 444, 30, 10);
  ctx.fillStyle = 'rgba(19, 30, 56, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 157, 251, 0.25)';
  ctx.stroke();

  ctx.fillStyle = '#8EA4D0';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('rahad-hassan.dev', 512, 34);
  ctx.textAlign = 'left';

  // Inner navigation bar
  roundedRect(ctx, 56, 86, 912, 48, 12);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.stroke();

  // Brand mark
  const brandGrad = ctx.createLinearGradient(76, 98, 112, 124);
  brandGrad.addColorStop(0, '#609DFB');
  brandGrad.addColorStop(1, '#A14CFF');
  roundedRect(ctx, 74, 98, 24, 24, 6);
  ctx.fillStyle = brandGrad;
  ctx.fill();

  ctx.fillStyle = '#E8EEF9';
  ctx.font = '700 15px sans-serif';
  ctx.fillText('BRAND STUDIO', 110, 116);

  // Abstract nav links
  ctx.fillStyle = 'rgba(155, 166, 193, 0.55)';
  [540, 622, 704, 782].forEach((x) => {
    roundedRect(ctx, x, 106, 54, 8, 4);
    ctx.fill();
  });

  // Nav CTA pill
  roundedRect(ctx, 862, 96, 88, 28, 8);
  ctx.fillStyle = brandGrad;
  ctx.fill();

  // Hero left copy bars (representing crisp website layout)
  ctx.fillStyle = '#609DFB';
  roundedRect(ctx, 64, 186, 128, 10, 5);
  ctx.fill();

  ctx.fillStyle = '#F4F7FF';
  ctx.font = '800 48px sans-serif';
  ctx.fillText('Build Digital', 64, 254);
  const txtGrad = ctx.createLinearGradient(64, 280, 420, 326);
  txtGrad.addColorStop(0, '#609DFB');
  txtGrad.addColorStop(1, '#A14CFF');
  ctx.fillStyle = txtGrad;
  ctx.fillText('Growth Engines.', 64, 312);

  // Body lines
  ctx.fillStyle = 'rgba(155, 166, 193, 0.45)';
  roundedRect(ctx, 64, 344, 370, 11, 5);
  ctx.fill();
  roundedRect(ctx, 64, 368, 318, 11, 5);
  ctx.fill();
  roundedRect(ctx, 64, 392, 240, 11, 5);
  ctx.fill();

  // Primary & secondary CTA buttons
  const ctaGrad = ctx.createLinearGradient(64, 428, 224, 472);
  ctaGrad.addColorStop(0, '#4B8BF5');
  ctaGrad.addColorStop(1, '#A14CFF');
  roundedRect(ctx, 64, 428, 152, 42, 10);
  ctx.fillStyle = ctaGrad;
  ctx.fill();

  roundedRect(ctx, 232, 428, 132, 42, 10);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.stroke();

  // Hero right preview graphic frame
  roundedRect(ctx, 514, 174, 446, 298, 18);
  ctx.fillStyle = 'rgba(12, 20, 40, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 157, 251, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Smooth glowing curve inside hero visual
  ctx.save();
  roundedRect(ctx, 514, 174, 446, 298, 18);
  ctx.clip();

  const areaGrad = ctx.createLinearGradient(514, 240, 514, 472);
  areaGrad.addColorStop(0, 'rgba(96, 157, 251, 0.34)');
  areaGrad.addColorStop(0.55, 'rgba(161, 76, 255, 0.16)');
  areaGrad.addColorStop(1, 'rgba(12, 20, 40, 0)');
  ctx.beginPath();
  ctx.moveTo(514, 472);
  ctx.lineTo(514, 412);
  ctx.bezierCurveTo(600, 392, 650, 315, 735, 330);
  ctx.bezierCurveTo(820, 345, 860, 235, 960, 215);
  ctx.lineTo(960, 472);
  ctx.closePath();
  ctx.fillStyle = areaGrad;
  ctx.fill();

  const strokeGrad = ctx.createLinearGradient(514, 0, 960, 0);
  strokeGrad.addColorStop(0, '#609DFB');
  strokeGrad.addColorStop(1, '#A14CFF');
  ctx.strokeStyle = strokeGrad;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(514, 412);
  ctx.bezierCurveTo(600, 392, 650, 315, 735, 330);
  ctx.bezierCurveTo(820, 345, 860, 235, 960, 215);
  ctx.stroke();

  // Horizontal dashed guide lines
  ctx.setLineDash([6, 8]);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
  ctx.lineWidth = 1;
  [240, 310, 380].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(540, y);
    ctx.lineTo(936, y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Accent nodes on curve
  [
    { x: 735, y: 330, c: '#609DFB' },
    { x: 892, y: 245, c: '#A14CFF' },
  ].forEach(({ x, y, c }) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  ctx.restore();

  // Bottom 3-column modular layout cards
  const cardW = 286;
  const cardGap = 24;
  const accents = ['#609DFB', '#8E78FF', '#A14CFF'];
  for (let i = 0; i < 3; i++) {
    const cx = 64 + i * (cardW + cardGap);
    roundedRect(ctx, cx, 514, cardW, 128, 16);
    ctx.fillStyle = 'rgba(15, 24, 48, 0.84)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Mini icon square
    roundedRect(ctx, cx + 22, 538, 34, 34, 9);
    ctx.fillStyle = `${accents[i]}29`;
    ctx.fill();
    ctx.strokeStyle = `${accents[i]}88`;
    ctx.stroke();

    ctx.fillStyle = '#E8EEF9';
    roundedRect(ctx, cx + 70, 545, 130, 10, 5);
    ctx.fill();
    ctx.fillStyle = 'rgba(155, 166, 193, 0.42)';
    roundedRect(ctx, cx + 70, 563, 96, 7, 3.5);
    ctx.fill();

    // Bottom wireframe rows
    ctx.fillStyle = 'rgba(148, 163, 184, 0.18)';
    roundedRect(ctx, cx + 22, 594, 240, 8, 4);
    ctx.fill();
    roundedRect(ctx, cx + 22, 612, 184, 8, 4);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createDashboardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 512, 360);
  bg.addColorStop(0, '#0C142B');
  bg.addColorStop(1, '#080D1D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 360);

  // Subtle violet top-right glow
  const glow = ctx.createRadialGradient(420, 40, 10, 420, 40, 220);
  glow.addColorStop(0, 'rgba(161, 76, 255, 0.34)');
  glow.addColorStop(1, 'rgba(161, 76, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 360);

  // Header strip
  ctx.fillStyle = '#E8EEF9';
  roundedRect(ctx, 28, 28, 128, 12, 6);
  ctx.fill();
  ctx.fillStyle = 'rgba(155, 166, 193, 0.45)';
  roundedRect(ctx, 28, 50, 88, 8, 4);
  ctx.fill();

  // Toggle pill visual
  roundedRect(ctx, 412, 28, 72, 28, 8);
  ctx.fillStyle = 'rgba(96, 157, 251, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 157, 251, 0.45)';
  ctx.stroke();

  // Bar chart visualizer (abstract bars, zero fake numeric stats)
  const bars = [0.42, 0.64, 0.52, 0.78, 0.66, 0.90, 0.74, 0.95, 0.84];
  const startX = 36;
  const barW = 34;
  const gap = 16;
  const baseY = 232;
  const maxH = 132;

  bars.forEach((h, idx) => {
    const bh = h * maxH;
    const x = startX + idx * (barW + gap);
    const y = baseY - bh;
    const barGrad = ctx.createLinearGradient(x, y, x, baseY);
    if (idx % 2 === 0) {
      barGrad.addColorStop(0, '#609DFB');
      barGrad.addColorStop(1, 'rgba(96, 157, 251, 0.14)');
    } else {
      barGrad.addColorStop(0, '#A14CFF');
      barGrad.addColorStop(1, 'rgba(161, 76, 255, 0.14)');
    }
    roundedRect(ctx, x, y, barW, bh, 8);
    ctx.fillStyle = barGrad;
    ctx.fill();
  });

  // Baseline
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(28, baseY + 12);
  ctx.lineTo(484, baseY + 12);
  ctx.stroke();

  // Lower modular rows (layout builder blocks)
  for (let i = 0; i < 2; i++) {
    const x = 28 + i * 234;
    roundedRect(ctx, x, 266, 222, 66, 14);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.stroke();

    roundedRect(ctx, x + 16, 284, 30, 30, 8);
    ctx.fillStyle = i === 0 ? '#609DFB' : '#A14CFF';
    ctx.globalAlpha = 0.25;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = 'rgba(232, 238, 249, 0.78)';
    roundedRect(ctx, x + 58, 289, 118, 9, 4.5);
    ctx.fill();
    ctx.fillStyle = 'rgba(155, 166, 193, 0.42)';
    roundedRect(ctx, x + 58, 306, 86, 7, 3.5);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createMobileScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 480;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 256, 480);
  bg.addColorStop(0, '#0C1530');
  bg.addColorStop(1, '#070B18');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 480);

  // Notch bar
  roundedRect(ctx, 88, 14, 80, 14, 7);
  ctx.fillStyle = '#03050C';
  ctx.fill();

  // Header
  const g = ctx.createLinearGradient(22, 48, 234, 48);
  g.addColorStop(0, '#609DFB');
  g.addColorStop(1, '#A14CFF');
  roundedRect(ctx, 22, 48, 24, 24, 7);
  ctx.fillStyle = g;
  ctx.fill();

  ctx.fillStyle = 'rgba(232, 238, 249, 0.7)';
  roundedRect(ctx, 196, 54, 38, 5, 2.5);
  ctx.fill();
  roundedRect(ctx, 206, 63, 28, 5, 2.5);
  ctx.fill();

  // Mobile hero card
  roundedRect(ctx, 22, 92, 212, 148, 18);
  const heroBg = ctx.createLinearGradient(22, 92, 234, 240);
  heroBg.addColorStop(0, 'rgba(96, 157, 251, 0.25)');
  heroBg.addColorStop(1, 'rgba(161, 76, 255, 0.25)');
  ctx.fillStyle = heroBg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 157, 251, 0.35)';
  ctx.stroke();

  ctx.fillStyle = '#F4F7FF';
  roundedRect(ctx, 40, 120, 146, 14, 7);
  ctx.fill();
  roundedRect(ctx, 40, 144, 118, 14, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(244, 247, 255, 0.45)';
  roundedRect(ctx, 40, 172, 158, 8, 4);
  ctx.fill();
  roundedRect(ctx, 40, 196, 98, 26, 8);
  ctx.fillStyle = g;
  ctx.fill();

  // Mobile product/service tiles
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const tx = 22 + col * 112;
      const ty = 262 + row * 98;
      roundedRect(ctx, tx, ty, 100, 84, 14);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.stroke();

      roundedRect(ctx, tx + 14, ty + 16, 26, 26, 7);
      ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(96,157,251,0.32)' : 'rgba(161,76,255,0.32)';
      ctx.fill();
      ctx.fillStyle = 'rgba(232,238,249,0.55)';
      roundedRect(ctx, tx + 14, ty + 54, 68, 7, 3.5);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createEmblemTexture(
  symbol: string,
  subtitle: string,
  accentA: string,
  accentB: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 256, 256);
  bg.addColorStop(0, '#101A36');
  bg.addColorStop(1, '#080D1C');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  // Inner soft radial highlight
  const rad = ctx.createRadialGradient(128, 110, 12, 128, 110, 130);
  rad.addColorStop(0, `${accentA}44`);
  rad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 256, 256);

  // Emblem ring
  const ringGrad = ctx.createLinearGradient(36, 36, 220, 220);
  ringGrad.addColorStop(0, accentA);
  ringGrad.addColorStop(1, accentB);
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 6;
  roundedRect(ctx, 20, 20, 216, 216, 44);
  ctx.stroke();

  // Main symbol text
  ctx.fillStyle = '#F4F7FF';
  ctx.font = symbol.length > 2 ? '800 66px sans-serif' : '800 108px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 128, 116);

  // Subtitle
  ctx.fillStyle = '#9BA6C1';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(subtitle, 128, 192);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}
