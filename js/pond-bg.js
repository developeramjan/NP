/* =========================================================
   Water Lotus & Swimming Fish Background — pond-bg.js
   Self-contained canvas background (easy to remove anytime)
   ========================================================= */
(() => {
  'use strict';

  const canvas = document.getElementById('pondBg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

  /* ---------- Resize ---------- */
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* ---------- Water Ripples (double concentric + interactive) ---------- */
  const ripples = [];
  const spawnRipple = (x, y, maxR = 85, strength = 1) => {
    if (ripples.length > 26) ripples.shift();
    ripples.push({
      x: x ?? Math.random() * width,
      y: y ?? Math.random() * height,
      r: 4,
      maxR: maxR + Math.random() * 55,
      speed: 0.45 + Math.random() * 0.35,
      strength,
    });
  };

  // Interactive ripples on click & gentle mouse movement
  let lastPointerRipple = 0;
  window.addEventListener('pointerdown', (e) => {
    if (!reducedMotion) spawnRipple(e.clientX, e.clientY, 110, 1.25);
  }, { passive: true });
  window.addEventListener('pointermove', (e) => {
    if (reducedMotion) return;
    const now = performance.now();
    if (now - lastPointerRipple > 240) {
      spawnRipple(e.clientX, e.clientY, 55, 0.75);
      lastPointerRipple = now;
    }
  }, { passive: true });

  /* ---------- Gentle Water Surface Waves & Caustics ---------- */
  const drawWaterSurface = (t, light) => {
    // Subtle underwater caustic glow patches
    const caustics = [
      { rx: 0.25, ry: 0.3, r: 220, phase: 0.4 },
      { rx: 0.72, ry: 0.35, r: 260, phase: 2.1 },
      { rx: 0.48, ry: 0.72, r: 240, phase: 4.0 },
    ];
    for (const c of caustics) {
      const cx = c.rx * width + Math.sin(t * 0.0004 + c.phase) * 40;
      const cy = c.ry * height + Math.cos(t * 0.00035 + c.phase) * 30;
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, c.r);
      if (light) {
        grad.addColorStop(0, 'rgba(14, 165, 233, 0.09)');
        grad.addColorStop(1, 'rgba(14, 165, 233, 0)');
      } else {
        grad.addColorStop(0, 'rgba(34, 211, 238, 0.08)');
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  /* ---------- Water Lotuses, Bangladeshi Shapla & Lily Pads ---------- */
  const lotusDefs = [
    { rx: 0.08, ry: 0.22, padR: 46, type: 'shapla', hue: 'red', phase: 0.2, notch: 0.6, bud: true },
    { rx: 0.91, ry: 0.18, padR: 52, type: 'shapla', hue: 'white', phase: 1.7, notch: 2.3, bud: true },
    { rx: 0.12, ry: 0.78, padR: 56, type: 'lotus', hue: 'violet', phase: 3.1, notch: 4.1 },
    { rx: 0.88, ry: 0.74, padR: 50, type: 'shapla', hue: 'red', phase: 4.6, notch: 5.2, bud: true },
    { rx: 0.05, ry: 0.52, padR: 38, type: 'shapla', hue: 'white', phase: 2.4, notch: 1.4 },
    { rx: 0.94, ry: 0.48, padR: 40, type: 'lotus', hue: 'pink', phase: 5.1, notch: 3.6 },
    { rx: 0.22, ry: 0.12, padR: 34, type: 'shapla', hue: 'white', phase: 0.9, notch: 2.9 },
    { rx: 0.76, ry: 0.88, padR: 42, type: 'shapla', hue: 'red', phase: 3.8, notch: 1.1, bud: true },
  ];

  const drawLilyPad = (x, y, r, notchAngle, light) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(notchAngle);

    // Pad body with V-notch
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, 0.22, Math.PI * 2 - 0.22);
    ctx.closePath();

    const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r);
    if (light) {
      grad.addColorStop(0, 'rgba(34, 197, 94, 0.32)');
      grad.addColorStop(1, 'rgba(13, 148, 136, 0.22)');
    } else {
      grad.addColorStop(0, 'rgba(20, 184, 166, 0.28)');
      grad.addColorStop(1, 'rgba(15, 118, 110, 0.16)');
    }
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle veins
    ctx.strokeStyle = light ? 'rgba(15, 118, 110, 0.2)' : 'rgba(94, 234, 212, 0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const a = 0.55 + i * 0.95;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85);
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawLotusFlower = (x, y, size, hue, rot, light) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const palettes = {
      pink: light
        ? { outer: 'rgba(236, 72, 153, 0.38)', inner: 'rgba(244, 114, 182, 0.55)' }
        : { outer: 'rgba(244, 114, 182, 0.34)', inner: 'rgba(251, 207, 232, 0.48)' },
      violet: light
        ? { outer: 'rgba(139, 92, 246, 0.36)', inner: 'rgba(167, 139, 250, 0.52)' }
        : { outer: 'rgba(167, 139, 250, 0.34)', inner: 'rgba(221, 214, 254, 0.48)' },
      white: light
        ? { outer: 'rgba(14, 165, 233, 0.26)', inner: 'rgba(255, 255, 255, 0.72)' }
        : { outer: 'rgba(186, 230, 253, 0.28)', inner: 'rgba(240, 249, 255, 0.46)' },
    };
    const p = palettes[hue] || palettes.pink;

    const drawPetalRing = (count, len, wid, offset, color) => {
      ctx.fillStyle = color;
      for (let i = 0; i < count; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / count + offset);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(wid, -len * 0.55, 0, -len);
        ctx.quadraticCurveTo(-wid, -len * 0.55, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    };

    drawPetalRing(8, size, size * 0.34, 0, p.outer);
    drawPetalRing(6, size * 0.72, size * 0.26, Math.PI / 6, p.inner);

    // Golden center
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.19, 0, Math.PI * 2);
    ctx.fillStyle = light ? 'rgba(245, 158, 11, 0.65)' : 'rgba(253, 224, 71, 0.62)';
    ctx.fill();

    ctx.restore();
  };

  /* ---------- Bangladeshi Shapla (National Water Lily) ---------- */
  const drawShapla = (x, y, size, hue, rot, light) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const isRed = hue === 'red';
    const isBlush = hue === 'blush';
    const outerColor = isRed
      ? (light ? 'rgba(220, 38, 38, 0.44)' : 'rgba(239, 68, 68, 0.42)')
      : isBlush
        ? (light ? 'rgba(244, 114, 182, 0.36)' : 'rgba(251, 207, 232, 0.34)')
        : (light ? 'rgba(186, 230, 253, 0.42)' : 'rgba(226, 232, 240, 0.34)');
    const midColor = isRed
      ? (light ? 'rgba(239, 68, 68, 0.62)' : 'rgba(248, 113, 113, 0.56)')
      : isBlush
        ? (light ? 'rgba(251, 207, 232, 0.68)' : 'rgba(253, 242, 248, 0.48)')
        : (light ? 'rgba(255, 255, 255, 0.82)' : 'rgba(248, 250, 252, 0.52)');
    const innerColor = isRed
      ? (light ? 'rgba(251, 113, 133, 0.78)' : 'rgba(252, 165, 165, 0.68)')
      : (light ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.66)');

    // Pointed star-like Shapla petals (3 layered rings)
    const drawStarRing = (count, len, wid, offset, color) => {
      ctx.fillStyle = color;
      for (let i = 0; i < count; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / count + offset);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(wid, -len * 0.45, 0, -len);
        ctx.quadraticCurveTo(-wid, -len * 0.45, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    };

    drawStarRing(10, size * 1.12, size * 0.22, 0, outerColor);
    drawStarRing(10, size * 0.88, size * 0.18, Math.PI / 10, midColor);
    drawStarRing(8, size * 0.62, size * 0.14, Math.PI / 8, innerColor);

    // Golden stamen crown
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = light ? 'rgba(245, 158, 11, 0.72)' : 'rgba(250, 204, 21, 0.7)';
    ctx.fill();

    ctx.fillStyle = light ? 'rgba(217, 119, 6, 0.7)' : 'rgba(254, 240, 138, 0.78)';
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * size * 0.15, Math.sin(a) * size * 0.15, size * 0.045, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  const drawShaplaBud = (x, y, size, hue, angle, light) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    // Green sepal base
    ctx.beginPath();
    ctx.ellipse(0, size * 0.15, size * 0.42, size * 0.55, 0, 0, Math.PI * 2);
    ctx.fillStyle = light ? 'rgba(16, 185, 129, 0.34)' : 'rgba(20, 184, 166, 0.3)';
    ctx.fill();
    // Pointed white/blush bud tip
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.85);
    ctx.quadraticCurveTo(size * 0.36, -size * 0.15, 0, size * 0.3);
    ctx.quadraticCurveTo(-size * 0.36, -size * 0.15, 0, -size * 0.85);
    ctx.fillStyle = hue === 'red'
      ? (light ? 'rgba(220, 38, 38, 0.62)' : 'rgba(248, 113, 113, 0.58)')
      : hue === 'blush'
        ? (light ? 'rgba(244, 114, 182, 0.55)' : 'rgba(251, 207, 232, 0.52)')
        : (light ? 'rgba(255, 255, 255, 0.82)' : 'rgba(241, 245, 249, 0.56)');
    ctx.fill();
    ctx.restore();
  };

  /* ---------- Swimming Fish (Koi) ---------- */
  const fishColors = [
    { body: 'rgba(251, 146, 60, 0.42)', fin: 'rgba(253, 186, 116, 0.3)', spot: 'rgba(255, 255, 255, 0.35)' },
    { body: 'rgba(34, 211, 238, 0.36)', fin: 'rgba(103, 232, 249, 0.26)', spot: 'rgba(255, 255, 255, 0.32)' },
    { body: 'rgba(244, 114, 182, 0.36)', fin: 'rgba(249, 168, 212, 0.26)', spot: 'rgba(255, 255, 255, 0.32)' },
    { body: 'rgba(167, 139, 250, 0.36)', fin: 'rgba(196, 181, 253, 0.26)', spot: 'rgba(255, 255, 255, 0.3)' },
    { body: 'rgba(249, 115, 22, 0.38)', fin: 'rgba(251, 191, 36, 0.28)', spot: 'rgba(255, 255, 255, 0.35)' },
  ];

  const fishes = Array.from({ length: 5 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 5 + Math.random() * 0.6;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      angle,
      speed: 0.45 + Math.random() * 0.35,
      size: 16 + Math.random() * 8,
      turnSpeed: (Math.random() - 0.5) * 0.008,
      turnTimer: 80 + Math.random() * 140,
      phase: Math.random() * Math.PI * 2,
      color: fishColors[i % fishColors.length],
    };
  });

  const drawFish = (f, t) => {
    const wag = Math.sin(t * 0.006 + f.phase) * 0.28;
    const s = f.size;

    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);

    // Side pectoral fins
    ctx.fillStyle = f.color.fin;
    ctx.beginPath();
    ctx.ellipse(s * 0.1, -s * 0.36, s * 0.35, s * 0.14, -0.5 + wag * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.1, s * 0.36, s * 0.35, s * 0.14, 0.5 - wag * 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Flowing tail fin
    ctx.save();
    ctx.translate(-s * 0.95, 0);
    ctx.rotate(wag);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-s * 0.55, -s * 0.45, -s * 0.85, -s * 0.35);
    ctx.quadraticCurveTo(-s * 0.5, 0, -s * 0.85, s * 0.35);
    ctx.quadraticCurveTo(-s * 0.55, s * 0.45, 0, 0);
    ctx.fillStyle = f.color.fin;
    ctx.fill();
    ctx.restore();

    // Streamlined body
    ctx.beginPath();
    ctx.moveTo(s, 0);
    ctx.quadraticCurveTo(s * 0.3, -s * 0.45, -s * 0.95, wag * s * 0.25);
    ctx.quadraticCurveTo(s * 0.3, s * 0.45, s, 0);
    ctx.fillStyle = f.color.body;
    ctx.fill();

    // Koi accent spot
    ctx.beginPath();
    ctx.ellipse(s * 0.25, 0, s * 0.28, s * 0.16, 0, 0, Math.PI * 2);
    ctx.fillStyle = f.color.spot;
    ctx.fill();

    ctx.restore();
  };

  /* ---------- Render loop ---------- */
  let lastRipple = 0;
  let lastFishWake = 0;
  const render = (t) => {
    ctx.clearRect(0, 0, width, height);
    const light = isLight();

    // 0. Water surface waves & caustic shimmer
    drawWaterSurface(t, light);

    // 1. Ripples (ambient + concentric double rings)
    if (!reducedMotion && t - lastRipple > 1100) {
      spawnRipple();
      lastRipple = t;
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += rp.speed;
      const progress = rp.r / rp.maxR;
      const alpha = (1 - progress) * (light ? 0.32 : 0.34) * (rp.strength || 1);
      if (alpha <= 0.008 || progress >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const rgb = light ? '14, 116, 144' : '56, 189, 248';
      ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();

      // Inner echo ring
      if (rp.r > 14) {
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r - 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 2. Swimming fish + gentle tail wake ripples
    const margin = 70;
    const emitWake = !reducedMotion && t - lastFishWake > 900;
    if (emitWake) lastFishWake = t;
    for (let i = 0; i < fishes.length; i++) {
      const f = fishes[i];
      if (!reducedMotion) {
        f.turnTimer -= 1;
        if (f.turnTimer <= 0) {
          f.turnSpeed = (Math.random() - 0.5) * 0.012;
          f.turnTimer = 90 + Math.random() * 160;
        }
        f.angle += f.turnSpeed;
        f.x += Math.cos(f.angle) * f.speed;
        f.y += Math.sin(f.angle) * f.speed;

        if (f.x > width + margin) f.x = -margin;
        if (f.x < -margin) f.x = width + margin;
        if (f.y > height + margin) f.y = -margin;
        if (f.y < -margin) f.y = height + margin;

        if (emitWake && i === Math.floor((t / 900) % fishes.length)) {
          spawnRipple(
            f.x - Math.cos(f.angle) * f.size,
            f.y - Math.sin(f.angle) * f.size,
            45,
            0.65
          );
        }
      }
      drawFish(f, t);
    }

    // 3. Floating water lotuses, Bangladeshi Shapla & lily pads
    const scale = width < 768 ? 0.72 : 1;
    for (const l of lotusDefs) {
      const swayX = reducedMotion ? 0 : Math.sin(t * 0.0005 + l.phase) * 8;
      const swayY = reducedMotion ? 0 : Math.cos(t * 0.00045 + l.phase) * 6;
      const x = l.rx * width + swayX;
      const y = l.ry * height + swayY;
      const r = l.padR * scale;

      // Subtle pulsing water ring around each pad
      const padRing = r + 5 + Math.sin(t * 0.002 + l.phase) * 3;
      ctx.beginPath();
      ctx.arc(x, y, padRing, 0, Math.PI * 2);
      ctx.strokeStyle = light ? 'rgba(14, 116, 144, 0.16)' : 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      drawLilyPad(x, y, r, l.notch + swayX * 0.01, light);
      if (l.type === 'shapla') {
        drawShapla(x, y, r * 0.58, l.hue, l.phase + swayY * 0.015, light);
        if (l.bud) {
          drawShaplaBud(
            x + Math.cos(l.notch + 0.8) * r * 0.88,
            y + Math.sin(l.notch + 0.8) * r * 0.88,
            r * 0.3,
            l.hue,
            l.notch + 0.5,
            light
          );
        }
      } else if (l.type === 'lotus') {
        drawLotusFlower(x, y, r * 0.56, l.hue, l.phase + swayY * 0.015, light);
      }
    }

    if (!reducedMotion) {
      rafId = requestAnimationFrame(render);
    }
  };

  const start = () => {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(render);
  };
  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (reducedMotion) {
    render(0);
  } else {
    start();
  }
})();
