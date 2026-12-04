/*
 * 姓名：程茗琪 | 学号：24002120212 | 时间：2026-12-02 | 大模型：GLM-5.3-Flash
 */
/* cmq_bg.js —— canvas 粒子光弧背景动画（登录页） */
'use strict';
function cmq_init_bg(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, particles = [], arcs = [], rafId = 0;

  function resize() {
    W = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    H = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
  }
  function rand(a, b) { return a + Math.random() * (b - a); }

  function makeParticles() {
    particles = [];
    const n = Math.min(60, Math.round(W * H / 38000));
    for (let i = 0; i < n; i++) {
      particles.push({
        x: rand(0, W), y: rand(0, H),
        r: rand(1, 2.6) * (window.devicePixelRatio || 1),
        vx: rand(-0.12, 0.12), vy: rand(-0.18, -0.04),
        alpha: rand(0.25, 0.7),
        tw: rand(0.008, 0.02), phase: rand(0, Math.PI * 2)
      });
    }
  }
  function makeArcs() {
    arcs = [];
    const n = 3;
    for (let i = 0; i < n; i++) {
      arcs.push({
        cx: rand(0.25, 0.75) * W, cy: rand(0.55, 0.9) * H,
        r: rand(0.28, 0.5) * W,
        a0: rand(0, Math.PI * 2), span: rand(0.5, 1.1),
        speed: rand(0.0015, 0.004) * (Math.random() < 0.5 ? -1 : 1),
        alpha: rand(0.10, 0.22),
        lw: rand(0.8, 1.6) * (window.devicePixelRatio || 1)
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    // 旋转光弧
    for (const a of arcs) {
      a.a0 += a.speed;
      ctx.beginPath();
      ctx.arc(a.cx, a.cy, a.r, a.a0, a.a0 + a.span);
      ctx.strokeStyle = 'rgba(255, 214, 130, ' + a.alpha + ')';
      ctx.lineWidth = a.lw;
      ctx.stroke();
    }

    // 漂浮金色光点
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      p.phase += p.tw;
      if (p.y < -10) { p.y = H + 10; p.x = rand(0, W); }
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      const alpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(235, 180, 90, ' + alpha.toFixed(3) + ')';
      ctx.fill();
    }
    rafId = requestAnimationFrame(draw);
  }

  resize();
  makeParticles();
  makeArcs();
  draw(0);
  window.addEventListener('resize', () => { resize(); makeParticles(); makeArcs(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else rafId = requestAnimationFrame(draw);
  });
}
