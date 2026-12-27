/* Hero background: a living neural network.
   Signals ("forward passes") travel layer to layer, nodes light up when hit,
   the cursor pushes nodes away and a click fires a new pass. */
(function () {
  const canvas = document.getElementById("neural");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const COLORS = { lime: [200, 255, 77], violet: [157, 139, 255], cyan: [94, 231, 255] };
  let W = 0, H = 0, DPR = 1;
  let layers = [];          // array of arrays of nodes
  let nodes = [];
  let particles = [];
  let pulses = [];
  let mouse = { x: -9999, y: -9999, active: false };
  let running = true;
  let lastPass = 0;

  function rgba(c, a) { return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }

  function build() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const mobile = W < 900;
    const sizes = mobile ? [3, 5, 6, 5, 3] : [3, 6, 8, 8, 6, 3];
    const x0 = mobile ? W * 0.08 : W * 0.5;
    const x1 = mobile ? W * 0.92 : W * 0.94;
    const y0 = H * (mobile ? 0.12 : 0.14);
    const y1 = H * (mobile ? 0.88 : 0.86);

    layers = []; nodes = [];
    sizes.forEach((n, li) => {
      const x = x0 + (x1 - x0) * (li / (sizes.length - 1));
      const layer = [];
      for (let i = 0; i < n; i++) {
        const y = y0 + (y1 - y0) * ((i + 0.5) / n) + (Math.random() - 0.5) * 18;
        const node = { bx: x, by: y, x, y, vx: 0, vy: 0, e: 0, li, phase: Math.random() * Math.PI * 2 };
        layer.push(node); nodes.push(node);
      }
      layers.push(layer);
    });

    const count = Math.round(Math.min(90, (W * H) / 16000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.3 + 0.3,
    }));
    pulses = [];
  }

  function fire(startNode) {
    const start = startNode || layers[0][Math.floor(Math.random() * layers[0].length)];
    start.e = 1;
    const color = Math.random() < 0.7 ? COLORS.lime : (Math.random() < 0.5 ? COLORS.violet : COLORS.cyan);
    spread(start, color);
  }

  function spread(node, color) {
    const next = layers[node.li + 1];
    if (!next || pulses.length > 90) return;
    const k = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < k; i++) {
      const to = next[Math.floor(Math.random() * next.length)];
      pulses.push({ from: node, to, t: 0, speed: 0.012 + Math.random() * 0.012, color });
    }
  }

  function step(time) {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);

    // ambient particles (constellation)
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    }
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) {
          ctx.strokeStyle = `rgba(255,255,255,${0.045 * (1 - d2 / 9000)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (mouse.active) {
        const dx = a.x - mouse.x, dy = a.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 26000) {
          ctx.strokeStyle = rgba(COLORS.violet, 0.22 * (1 - d2 / 26000));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(237,234,245,0.35)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }

    // node physics: idle breathing + cursor repulsion + spring home
    const t = time * 0.001;
    for (const n of nodes) {
      const tx = n.bx + Math.sin(t * 0.6 + n.phase) * 4;
      const ty = n.by + Math.cos(t * 0.5 + n.phase) * 5;
      n.vx += (tx - n.x) * 0.03; n.vy += (ty - n.y) * 0.03;
      if (mouse.active) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 130 && d > 0.1) {
          const f = (1 - d / 130) * 1.6;
          n.vx += (dx / d) * f; n.vy += (dy / d) * f;
          n.e = Math.max(n.e, 0.5 * (1 - d / 130));
        }
      }
      n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
      n.e *= 0.955;
    }

    // edges
    ctx.lineWidth = 1;
    for (let li = 0; li < layers.length - 1; li++) {
      for (const a of layers[li]) {
        for (const b of layers[li + 1]) {
          const glow = Math.max(a.e, b.e);
          ctx.strokeStyle = glow > 0.05 ? rgba(COLORS.lime, 0.05 + glow * 0.18) : "rgba(255,255,255,0.05)";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }

    // pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      const x = p.from.x + (p.to.x - p.from.x) * p.t;
      const y = p.from.y + (p.to.y - p.from.y) * p.t;
      const tailT = Math.max(0, p.t - 0.12);
      const tx = p.from.x + (p.to.x - p.from.x) * tailT;
      const ty = p.from.y + (p.to.y - p.from.y) * tailT;
      const g = ctx.createLinearGradient(tx, ty, x, y);
      g.addColorStop(0, rgba(p.color, 0)); g.addColorStop(1, rgba(p.color, 0.9));
      ctx.strokeStyle = g; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = rgba(p.color, 1);
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
      if (p.t >= 1) {
        pulses.splice(i, 1);
        p.to.e = 1;
        if (Math.random() < 0.85) spread(p.to, p.color);
      }
    }

    // nodes
    for (const n of nodes) {
      const r = 3 + n.e * 3.5;
      if (n.e > 0.05) {
        ctx.fillStyle = rgba(COLORS.lime, n.e * 0.18);
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = n.e > 0.05 ? rgba(COLORS.lime, 0.5 + n.e * 0.5) : "#2a2a36";
      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    if (time - lastPass > 1300) { fire(); lastPass = time; }
    requestAnimationFrame(step);
  }

  function drawStatic() {
    running = false;
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    for (let li = 0; li < layers.length - 1; li++)
      for (const a of layers[li]) for (const b of layers[li + 1]) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    ctx.fillStyle = "#c8ff4d";
    for (const n of nodes) { ctx.beginPath(); ctx.arc(n.x, n.y, 3, 0, Math.PI * 2); ctx.fill(); }
  }

  build();
  let resizeT;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { build(); if (reduced) drawStatic(); }, 150);
  });

  if (reduced) { drawStatic(); return; }

  const hero = canvas.parentElement;
  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
  });
  hero.addEventListener("pointerleave", () => { mouse.active = false; });
  hero.addEventListener("click", (e) => {
    if (e.target.closest("a,button")) return;
    // fire from the input node closest to the click height
    let best = layers[0][0], bd = Infinity;
    for (const n of layers[0]) { const d = Math.abs(n.y - mouse.y); if (d < bd) { bd = d; best = n; } }
    fire(best); fire(best);
  });

  // pause when the hero is off-screen
  new IntersectionObserver(([entry]) => {
    const was = running;
    running = entry.isIntersecting;
    if (running && !was) requestAnimationFrame(step);
  }).observe(hero);

  requestAnimationFrame(step);
})();
