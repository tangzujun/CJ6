export function setupHiDPICanvas(canvas, logicalW, logicalH) {
  if (!canvas) return null;
  const dpr = Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1);
  const w = logicalW || Number(canvas.getAttribute('width')) || canvas.clientWidth || 140;
  const h = logicalH || Number(canvas.getAttribute('height')) || canvas.clientHeight || 140;

  canvas.__logicalW = w;
  canvas.__logicalH = h;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  return ctx;
}

export function getCanvasSize(ctx) {
  const c = ctx.canvas;
  return {
    w: c.__logicalW || c.width,
    h: c.__logicalH || c.height,
  };
}
