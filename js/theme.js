(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const img = document.getElementById('skyImg');
  const canvas = document.getElementById('petals');
  const ctx = canvas.getContext('2d');
  let w, h, flakes = [];
  const rand = (a, b) => a + Math.random() * (b - a);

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

  let pos = 0;
  function frame() {
    // Scrolling travels from the sky, past Kailash, down to the mandap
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
      ctx.beginPath();
      if (f.petal) ctx.ellipse(f.x, f.y, f.r * 2.6, f.r * 1.5 * Math.abs(Math.cos(f.a)) + 1, f.a, 0, 6.28);
      else ctx.arc(f.x, f.y, f.r, 0, 6.28);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize();
  frame();
})();
