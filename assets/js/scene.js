(() => {
  const sun = document.querySelector(".sun"),
    hero = document.querySelector(".hero");
  const DROP = 210;
  let sunCur = 0,
    sunRun = false;
  const scene = document.querySelector(".scene");
  const sunTarget = () => {
    const y = window.scrollY || 0;
    const top = scene.getBoundingClientRect().top + y;
    const D = Math.max(220, top - innerHeight * 0.15);
    const p = Math.min(1, Math.max(0, y / D));
    return 1 - Math.pow(1 - p, 2);
  };
  function sunPaint() {
    sun.style.transform =
      "translateY(" +
      (DROP * (1 - sunCur)).toFixed(1) +
      "px) scale(" +
      (0.92 + 0.14 * sunCur).toFixed(3) +
      ")";
    sun.style.opacity = (0.35 + 0.65 * sunCur).toFixed(3);
    sun.style.filter =
      "drop-shadow(0 0 " +
      (70 * sunCur).toFixed(0) +
      "px rgba(255,211,107," +
      (0.85 * sunCur).toFixed(2) +
      "))";
  }
  function sunStep() {
    const t = sunTarget();
    sunCur += (t - sunCur) * 0.07;
    if (Math.abs(t - sunCur) < 0.002) sunCur = t;
    sunPaint();
    if (sunCur !== t) requestAnimationFrame(sunStep);
    else sunRun = false;
  }
  function sunKick() {
    if (!sunRun) {
      sunRun = true;
      requestAnimationFrame(sunStep);
    }
  }
  addEventListener("scroll", sunKick, { passive: true });
  addEventListener("resize", sunKick);
  sunCur = sunTarget();
  sunPaint();
})();
