(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const img = document.getElementById('skyImg');
  const canvas = document.getElementById('petals');
  const ctx = canvas.getContext('2d');
  let w, h, flakes = [], bits = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  const COLORS = ['rgba(228,72,110,.9)', 'rgba(255,170,60,.9)', 'rgba(255,255,255,.85)'];

  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    flakes = Array.from({ length: w < 640 ? 40 : 90 }, (_, i) => ({
      x: rand(0, w), y: rand(0, h),
      petal: i % 3 === 0,            // every third is a rose petal, the rest snow
      r: rand(1.2, 2.8), vy: rand(.3, .9),
      a: rand(0, 6.28), spin: rand(.01, .035)
    }));
  }

  // Touch or mouse: a small shower of petals and snow from the contact point
  function shower(x, y, n) {
    for (let i = 0; i < n && bits.length < 260; i++) {
      const petal = Math.random() < .6;
      bits.push({
        x: x + rand(-14, 14), y: y + rand(-10, 10),
        vx: rand(-1.6, 1.6), vy: rand(-2.2, .4),
        r: rand(1.6, 3.4), petal, c: petal ? COLORS[Math.random() < .7 ? 0 : 1] : COLORS[2],
        a: rand(0, 6.28), spin: rand(.04, .1), life: rand(90, 170), age: 0
      });
    }
  }
  let last = 0;
  const trail = (x, y) => { const t = performance.now(); if (t - last > 45) { last = t; shower(x, y, 2); } };
  addEventListener('pointerdown', e => shower(e.clientX, e.clientY, 22), { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) trail(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) trail(t.clientX, t.clientY); }, { passive: true });

  function draw(x, y, r, petal, a) {
    ctx.beginPath();
    if (petal) ctx.ellipse(x, y, r * 2.6, r * 1.5 * Math.abs(Math.cos(a)) + 1, a, 0, 6.28);
    else ctx.arc(x, y, r, 0, 6.28);
    ctx.fill();
  }

  let pos = 0;
  function frame() {
    // Scrolling travels from the sky, past Kailash, down to the prayer flags
    const max = document.documentElement.scrollHeight - innerHeight;
    const target = max > 0 ? scrollY / max : 0;
    pos += (target - pos) * .06;
    const travel = Math.max(0, img.offsetHeight - innerHeight);
    img.style.transform = `translateY(${-pos * travel}px)`;

    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.a += f.spin;
      f.y += f.petal ? f.vy * 1.3 : f.vy;
      f.x += Math.sin(f.a) * .6;
      if (f.y > h + 10) { f.y = -10; f.x = rand(0, w); }
      ctx.fillStyle = f.petal ? 'rgba(228,72,110,.85)' : 'rgba(255,255,255,.75)';
      draw(f.x, f.y, f.r, f.petal, f.a);
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.age++; b.a += b.spin;
      b.vy += .045; b.vx *= .985;           // gentle gravity, then drift down
      b.x += b.vx + Math.sin(b.a) * .5; b.y += b.vy;
      if (b.age > b.life || b.y > h + 20) { bits.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, (b.life - b.age) / 40);
      ctx.fillStyle = b.c;
      draw(b.x, b.y, b.r, b.petal, b.a);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize();
  frame();
})();