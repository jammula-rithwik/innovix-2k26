// Animated mesh gradient background (Apple Music style).
(function () {
  const COLORS = ["#04150D", "#0B3D2A", "#17A35B", "#0B3D2A", "#000000"]; // change these
  const BASE = "#000000";
  const SPEED = 1; // higher = faster

  function start() {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;top:0;left:0;width:100%;height:100lvh;z-index:-1;pointer-events:none";
    document.documentElement.style.background = BASE;
    document.body.style.background = "transparent";
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    // Tiny canvas stretched to full screen = free blur.
    // Same shape as the screen, so the glows stay round on phones too.
    let W, H;
    function resize() {
      const w = window.innerWidth, h = window.innerHeight;
      const k = 160 / Math.max(w, h);
      W = canvas.width = Math.round(w * k);
      H = canvas.height = Math.round(h * k);
    }
    resize();
    window.addEventListener("resize", resize);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    function draw(ms) {
      const t = still.matches ? 0 : (ms / 1000) * SPEED;
      ctx.fillStyle = BASE;
      ctx.fillRect(0, 0, W, H);

      COLORS.forEach((color, i) => {
        const x = W / 2 + W * 0.44 * Math.sin(t * (0.11 + i * 0.023) + i * 2.1);
        const y = H / 2 + H * 0.45 * Math.cos(t * (0.09 + i * 0.031) + i * 1.3);
        const r = Math.sqrt(W * H) * (0.6 + 0.16 * Math.sin(t * 0.13 + i));
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, color + "00");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
