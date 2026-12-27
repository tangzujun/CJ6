import { speedFromKmh, altFromM, vsFromMs, pressFromKg } from '../core/units.js';
import { getCanvasSize } from '../core/canvasDpr.js';

function drawBezel(ctx, cx, cy, r, title, unit = '') {
  const { w, h } = getCanvasSize(ctx);
  ctx.clearRect(0, 0, w, h);

  // 金属仪表外框与细腻立体高光
  const bezelGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  bezelGrad.addColorStop(0, '#2a3942');
  bezelGrad.addColorStop(0.5, '#161f24');
  bezelGrad.addColorStop(1, '#0d1317');

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bezelGrad;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#435a54';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#0a0f13';
  ctx.fill();

  if (title) {
    ctx.fillStyle = '#9fb3c8';
    ctx.font = `bold ${Math.max(9, Math.round(r * 0.16))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(title, cx, cy - r * 0.34);
  }
  if (unit) {
    ctx.fillStyle = '#64748b';
    ctx.font = `${Math.max(8, Math.round(r * 0.13))}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(unit, cx, cy + r * 0.44);
  }
}

function drawGlassGlare(ctx, cx, cy, r) {
  ctx.save();
  const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r * 0.4, cy + r * 0.4);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.015)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

function drawNeedle(ctx, cx, cy, angleRad, len, color = '#f8fafc', width = 2.4) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-len * 0.18, 0);
  ctx.lineTo(len, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, Math.max(3, width * 1.55), 0, Math.PI * 2);
  ctx.fillStyle = '#cbd5e1';
  ctx.fill();
  ctx.restore();
}

function drawArc(ctx, cx, cy, r, startA, endA, color, width = 3.6) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, startA, endA);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

// 1. 自适应量程空速表 (支持 180kt 通航 / 280kt 涡桨支线 / 400kt 干线客机 / 400km/h / 850km/h 军机)
export function drawAirspeed(ctx, iasKmh, pack = null) {
  const unit = pack?.units?.speed || 'kmh';
  const sp = pack?.specs?.speeds;
  const vneUnit = sp ? speedFromKmh(sp.vne, unit) : (unit === 'kt' ? 163 : 350);

  let maxVal;
  let step;
  if (unit === 'kt') {
    if (vneUnit > 280) { maxVal = 400; step = 50; }
    else if (vneUnit > 185) { maxVal = 280; step = 40; }
    else { maxVal = 180; step = 20; }
  } else {
    if (vneUnit > 420) { maxVal = 850; step = 100; }
    else { maxVal = 400; step = 50; }
  }
  const val = speedFromKmh(iasKmh, unit);

  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '空速', unit === 'kt' ? 'KNOTS' : 'km/h');
  const mapA = (v) => -Math.PI * 0.5 + (Math.max(0, Math.min(maxVal, v)) / maxVal) * Math.PI * 1.85;

  const vFlapMin = sp ? speedFromKmh(sp.stallFlaps, unit) : (unit === 'kt' ? 40 : 85);
  const vFlapMax = sp ? speedFromKmh(sp.maxFlaps, unit) : (unit === 'kt' ? 85 : 200);
  const vCleanMin = sp ? speedFromKmh(sp.stallClean, unit) : (unit === 'kt' ? 48 : 100);
  const vNormalMax = sp ? speedFromKmh(sp.maxLevel, unit) : (unit === 'kt' ? 129 : 290);
  const vne = vneUnit;

  drawArc(ctx, cx, cy, r - 9, mapA(vFlapMin), mapA(vFlapMax), 'rgba(248,250,252,0.6)', 3);
  drawArc(ctx, cx, cy, r - 13, mapA(vCleanMin), mapA(vNormalMax), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 13, mapA(vNormalMax), mapA(vne), '#f59e0b', 3.5);
  drawArc(ctx, cx, cy, r - 13, mapA(vne), mapA(maxVal), '#ef4444', 4);

  for (let v = 0; v <= maxVal; v += step) {
    const a = mapA(v);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 17), cy + Math.sin(a) * (r - 17));
    ctx.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
    ctx.stroke();

    const showLabel = v > 0 && v < maxVal && (
      maxVal >= 800 ? v % 200 === 0
        : (maxVal === 400 ? v % 100 === 0
          : (maxVal === 180 ? v % 40 === 0 : true))
    );
    if (showLabel) {
      ctx.fillStyle = '#e2e8f0';
      ctx.font = `${Math.max(8, Math.round(r * 0.155))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(v), cx + Math.cos(a) * (r - 27), cy + Math.sin(a) * (r - 27));
    }
  }
  drawNeedle(ctx, cx, cy, mapA(val), r - 15, '#f8fafc', 2.4);
  drawGlassGlare(ctx, cx, cy, r);
}

// 2. 地平仪
export function drawAttitude(ctx, pitchDeg, rollDeg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '', '');

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
  ctx.clip();

  ctx.translate(cx, cy);
  ctx.rotate((-rollDeg * Math.PI) / 180);
  const pitchPx = Math.max(-r * 0.8, Math.min(r * 0.8, (pitchDeg / 35) * r));
  ctx.translate(0, pitchPx);

  ctx.fillStyle = '#1d6fa5';
  ctx.fillRect(-r * 2, -r * 2, r * 4, r * 2);
  ctx.fillStyle = '#6b472a';
  ctx.fillRect(-r * 2, 0, r * 4, r * 2);

  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-r * 1.5, 0);
  ctx.lineTo(r * 1.5, 0);
  ctx.stroke();

  [-20, -10, 10, 20].forEach((deg) => {
    const py = -(deg / 35) * r;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-r * 0.28, py);
    ctx.lineTo(r * 0.28, py);
    ctx.stroke();
  });
  ctx.restore();

  [-30, -15, 0, 15, 30].forEach((ang) => {
    const a = -Math.PI / 2 + (ang * Math.PI) / 180;
    ctx.strokeStyle = ang === 0 ? '#fbbf24' : '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
    ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5));
    ctx.stroke();
  });

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy);
  ctx.lineTo(cx - r * 0.14, cy);
  ctx.lineTo(cx - r * 0.14, cy + 5);
  ctx.moveTo(cx + r * 0.42, cy);
  ctx.lineTo(cx + r * 0.14, cy);
  ctx.lineTo(cx + r * 0.14, cy + 5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = '#fbbf24';
  ctx.fill();
  drawGlassGlare(ctx, cx, cy, r);
}

// 3. 高度表
export function drawAltimeter(ctx, altM, pack = null) {
  const unit = pack?.units?.altitude || 'm';
  const val = Math.max(0, altFromM(altM, unit));
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '高度', unit === 'ft' ? 'ft ×100' : 'm ×100');

  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 15), cy + Math.sin(a) * (r - 15));
    ctx.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = `${Math.max(8, Math.round(r * 0.18))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i), cx + Math.cos(a) * (r - 25), cy + Math.sin(a) * (r - 25));
  }

  const bigAngle = -Math.PI / 2 + ((val % 10000) / 10000) * Math.PI * 2;
  const smallAngle = -Math.PI / 2 + ((val % 1000) / 1000) * Math.PI * 2;
  drawNeedle(ctx, cx, cy, bigAngle, r * 0.48, '#94a3b8', 3.4);
  drawNeedle(ctx, cx, cy, smallAngle, r - 14, '#f8fafc', 2.2);
  drawGlassGlare(ctx, cx, cy, r);
}

// 4. 升降速度表
export function drawVSI(ctx, vsMs, pack = null) {
  const unit = pack?.units?.vs || 'ms';
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  const isFpm = unit === 'fpm';
  const isJet = pack?.capabilities?.propulsionType === 'jet';
  const maxVal = isFpm ? 2000 : (isJet ? 30 : 20);
  const val = vsFromMs(vsMs, unit);

  drawBezel(ctx, cx, cy, r, '升降', isFpm ? '×100 fpm' : 'm/s');
  const mapA = (v) => Math.PI + (Math.max(-maxVal, Math.min(maxVal, v)) / maxVal) * Math.PI * 0.85;

  const ticks = isFpm
    ? [-2000, -1000, -500, 0, 500, 1000, 2000]
    : (isJet ? [-30, -15, -5, 0, 5, 15, 30] : [-20, -10, -5, 0, 5, 10, 20]);

  ticks.forEach((v) => {
    const a = mapA(v);
    ctx.strokeStyle = v === 0 ? '#38bdf8' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 15), cy + Math.sin(a) * (r - 15));
    ctx.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = `${Math.max(8, Math.round(r * 0.16))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const lbl = isFpm ? String(Math.abs(v) / 100) : String(Math.abs(v));
    ctx.fillText(lbl, cx + Math.cos(a) * (r - 25), cy + Math.sin(a) * (r - 25));
  });

  drawNeedle(ctx, cx, cy, mapA(val), r - 15, '#f8fafc', 2.3);
  drawGlassGlare(ctx, cx, cy, r);
}

// 5. 转弯侧滑仪
export function drawTurnSlip(ctx, yawRateRad, betaDeg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '转弯侧滑', '踩球居中');
  const turnAng = -Math.PI / 2 + Math.max(-0.55, Math.min(0.55, yawRateRad * 2.2));
  drawNeedle(ctx, cx, cy, turnAng, r * 0.62, '#f8fafc', 3);

  const tubeY = cy + r * 0.36;
  const tubeW = r * 1.1;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(cx - tubeW / 2, tubeY - 7, tubeW, 14);
  ctx.strokeStyle = '#64748b';
  ctx.strokeRect(cx - tubeW / 2, tubeY - 7, tubeW, 14);

  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 7, tubeY - 7);
  ctx.lineTo(cx - 7, tubeY + 7);
  ctx.moveTo(cx + 7, tubeY - 7);
  ctx.lineTo(cx + 7, tubeY + 7);
  ctx.stroke();

  const ballOffset = Math.max(-tubeW * 0.38, Math.min(tubeW * 0.38, (betaDeg / 18) * (tubeW * 0.4)));
  ctx.beginPath();
  ctx.arc(cx + ballOffset, tubeY, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = '#fbbf24';
  ctx.fill();
  drawGlassGlare(ctx, cx, cy, r);
}

// 6. 航向罗盘
export function drawHeading(ctx, headingDeg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '', '');

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-headingDeg * Math.PI) / 180);

  const labels = { 0: 'N', 90: 'E', 180: 'S', 270: 'W', 30: '3', 60: '6', 120: '12', 150: '15', 210: '21', 240: '24', 300: '30', 330: '33' };
  for (let d = 0; d < 360; d += 15) {
    const a = -Math.PI / 2 + (d * Math.PI) / 180;
    const major = d % 30 === 0;
    ctx.strokeStyle = major ? '#f8fafc' : '#64748b';
    ctx.lineWidth = major ? 1.6 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r - (major ? 14 : 10)), Math.sin(a) * (r - (major ? 14 : 10)));
    ctx.lineTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5));
    ctx.stroke();

    if (labels[d]) {
      ctx.save();
      ctx.translate(Math.cos(a) * (r - 23), Math.sin(a) * (r - 23));
      ctx.rotate((d * Math.PI) / 180);
      ctx.fillStyle = d % 90 === 0 ? '#38bdf8' : '#e2e8f0';
      ctx.font = `bold ${Math.max(8, Math.round(r * 0.18))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[d], 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();

  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.moveTo(cx, cy - r + 4);
  ctx.lineTo(cx - 5, cy - r + 13);
  ctx.lineTo(cx + 5, cy - r + 13);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = `bold ${Math.max(10, Math.round(r * 0.22))}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.round(headingDeg).toString().padStart(3, '0')}°`, cx, cy + 5);
  drawGlassGlare(ctx, cx, cy, r);
}

// 7. 进气压力表
export function drawManifold(ctx, mmHg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '进气压力', 'mmHg');
  const mapA = (v) => Math.PI * 0.75 + ((Math.max(300, Math.min(1000, v)) - 300) / 700) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(550), mapA(830), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(860), mapA(1000), '#ef4444', 4);

  [300, 500, 700, 900].forEach((v) => {
    const a = mapA(v);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `${Math.max(8, Math.round(r * 0.16))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(v / 100), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  });

  drawNeedle(ctx, cx, cy, mapA(mmHg), r - 14, '#38bdf8', 2.4);
  drawGlassGlare(ctx, cx, cy, r);
}

// 8. 转速表
export function drawRPM(ctx, rpm, pack = null) {
  const maxRpm = pack?.specs?.rpmGaugeMax || 3000;
  const green = pack?.specs?.rpmGreenRange || [1800, 2350];
  const red = pack?.specs?.rpmRedline || 2400;

  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '转速', '×100 RPM');
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(maxRpm, v)) / maxRpm) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(green[0]), mapA(green[1]), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(red), mapA(maxRpm), '#ef4444', 4);

  for (let v = 0; v <= maxRpm; v += 500) {
    const a = mapA(v);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `${Math.max(8, Math.round(r * 0.16))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(v / 100), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  }

  drawNeedle(ctx, cx, cy, mapA(rpm), r - 14, '#4ade80', 2.4);
  drawGlassGlare(ctx, cx, cy, r);
}

// 9. 汽缸头温度表
export function drawCHT(ctx, chtC) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '汽缸温度', `${Math.round(chtC)}°C`);
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(250, v)) / 250) * Math.PI * 1.5;
  drawArc(ctx, cx, cy, r - 11, mapA(140), mapA(195), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(215), mapA(250), '#ef4444', 4);
  drawNeedle(ctx, cx, cy, mapA(chtC), r - 14, chtC > 215 ? '#ef4444' : '#fbbf24', 2.4);
  drawGlassGlare(ctx, cx, cy, r);
}

// 10. 发动机三用表
export function drawEMI3K(ctx, oilTempC, oilPressKg, fuelPressKg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '三用表', '');
  ctx.textAlign = 'center';
  ctx.font = `bold ${Math.max(9, Math.round(r * 0.17))}px monospace`;
  ctx.fillStyle = oilTempC >= 40 && oilTempC <= 85 ? '#4ade80' : '#fbbf24';
  ctx.fillText(`油温 ${Math.round(oilTempC)}°C`, cx, cy - r * 0.05);
  ctx.fillStyle = oilPressKg >= 3.5 ? '#38bdf8' : '#ef4444';
  ctx.fillText(`滑压 ${oilPressKg.toFixed(1)}`, cx, cy + r * 0.22);
  ctx.fillStyle = fuelPressKg >= 0.2 ? '#cbd5e1' : '#f59e0b';
  ctx.fillText(`燃压 ${fuelPressKg.toFixed(2)}`, cx, cy + r * 0.47);
  drawGlassGlare(ctx, cx, cy, r);
}

// 11. 冷气双针压力表
export function drawAirPressure(ctx, mainAirKg, emergAirKg) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '冷气压力', 'kg/cm²');
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(60, v)) / 60) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(0), mapA(20), '#ef4444', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(35), mapA(55), '#22c55e', 3.5);

  drawNeedle(ctx, cx, cy, mapA(emergAirKg), r * 0.62, '#fbbf24', 2);
  drawNeedle(ctx, cx, cy, mapA(mainAirKg), r - 14, '#38bdf8', 2.6);

  ctx.fillStyle = '#94a3b8';
  ctx.font = `${Math.max(8, Math.round(r * 0.15))}px monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(`主${Math.round(mainAirKg)} 应${Math.round(emergAirKg)}`, cx, cy + r * 0.68);
  drawGlassGlare(ctx, cx, cy, r);
}

// 12. 燃油与滑油综合表
export function drawFuelOil(ctx, fuelKg, oilTempC, oilPressKg, pack = null) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  const cap = pack?.specs?.fuelCapacityKg || 145;
  const fuelPct = Math.round(Math.max(0, Math.min(100, (fuelKg / cap) * 100)));
  const isPsi = pack?.units?.pressure === 'psi';
  const oilTxt = isPsi ? `${Math.round(pressFromKg(oilPressKg, 'psi'))}psi` : `${oilPressKg.toFixed(1)}kg`;

  drawBezel(ctx, cx, cy, r, '燃油/滑油', '');
  ctx.textAlign = 'center';
  ctx.font = `bold ${Math.max(9, Math.round(r * 0.17))}px monospace`;
  ctx.fillStyle = fuelPct > 20 ? '#4ade80' : '#ef4444';
  ctx.fillText(`油量 ${fuelPct}%`, cx, cy - r * 0.05);
  ctx.fillStyle = oilPressKg >= 3.0 ? '#38bdf8' : '#ef4444';
  ctx.fillText(`油压 ${oilTxt}`, cx, cy + r * 0.22);
  ctx.fillStyle = oilTempC >= 30 && oilTempC <= 105 ? '#cbd5e1' : '#fbbf24';
  ctx.fillText(`油温 ${Math.round(oilTempC)}°C`, cx, cy + r * 0.47);
  drawGlassGlare(ctx, cx, cy, r);
}

// 13. 电源总线电压/电流表
export function drawVoltsAmps(ctx, batteryOn, generatorOn, engineRunning) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '电源总线', 'VOLTS / AMP');
  const volts = !batteryOn ? 0.0 : (generatorOn && engineRunning ? 28.1 : 24.4);
  const amps = !batteryOn ? 0 : (generatorOn && engineRunning ? +8 : -6);

  ctx.textAlign = 'center';
  ctx.font = `bold ${Math.max(11, Math.round(r * 0.22))}px monospace`;
  ctx.fillStyle = volts >= 27 ? '#4ade80' : volts >= 23 ? '#fbbf24' : '#64748b';
  ctx.fillText(`${volts.toFixed(1)} V`, cx, cy + r * 0.05);

  ctx.font = `${Math.max(9, Math.round(r * 0.16))}px monospace`;
  ctx.fillStyle = amps >= 0 ? '#38bdf8' : '#f87171';
  ctx.fillText(`${amps >= 0 ? '+' : ''}${amps} A`, cx, cy + r * 0.30);
  drawGlassGlare(ctx, cx, cy, r);
}

// 14. 涡扇喷气发动机 N1% 转速表 (0 - 110%)
export function drawN1(ctx, n1Pct) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '涡扇 N1', `${n1Pct.toFixed(0)}%`);
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(110, v)) / 110) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(28), mapA(100), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(101), mapA(110), '#ef4444', 4);

  [0, 20, 40, 60, 80, 100].forEach((v) => {
    const a = mapA(v);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `${Math.max(8, Math.round(r * 0.15))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(v), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  });

  drawNeedle(ctx, cx, cy, mapA(n1Pct), r - 14, '#38bdf8', 2.5);
  drawGlassGlare(ctx, cx, cy, r);
}

// 15. 涡扇喷气发动机 EGT 排气温度表 (0 - 900 °C)
export function drawEGT(ctx, egtC, label = '排气 EGT') {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, label, `${Math.round(egtC)}°C`);
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(900, v)) / 900) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(400), mapA(720), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(720), mapA(780), '#f59e0b', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(780), mapA(900), '#ef4444', 4);

  [0, 3, 6, 9].forEach((v) => {
    const a = mapA(v * 100);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `${Math.max(8, Math.round(r * 0.16))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(v), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  });

  drawNeedle(ctx, cx, cy, mapA(egtC), r - 14, egtC > 765 ? '#ef4444' : '#fb7185', 2.4);
  drawGlassGlare(ctx, cx, cy, r);
}

// 16. 涡桨发动机扭矩与桨转速双指示表 (ATR 72 TQ% & NP%)
export function drawTorqueNP(ctx, tqPct, npPct, propBrakeOn = false) {
  const { w, h } = getCanvasSize(ctx);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * 0.46;

  drawBezel(ctx, cx, cy, r, '扭矩 TQ%', propBrakeOn ? 'PROP BRK' : `NP ${Math.round(npPct)}%`);
  const mapA = (v) => Math.PI * 0.75 + (Math.max(0, Math.min(115, v)) / 115) * Math.PI * 1.5;

  drawArc(ctx, cx, cy, r - 11, mapA(10), mapA(100), '#22c55e', 3.5);
  drawArc(ctx, cx, cy, r - 11, mapA(100), mapA(115), '#ef4444', 4);

  [0, 25, 50, 75, 100].forEach((v) => {
    const a = mapA(v);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = `${Math.max(8, Math.round(r * 0.15))}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(v), cx + Math.cos(a) * (r - 22), cy + Math.sin(a) * (r - 22));
  });

  drawNeedle(ctx, cx, cy, mapA(npPct), r * 0.60, '#fbbf24', 2);
  drawNeedle(ctx, cx, cy, mapA(tqPct), r - 14, '#38bdf8', 2.6);
  drawGlassGlare(ctx, cx, cy, r);
}

export function renderGauge(ctx, gaugeSpec, state, pack) {
  const type = typeof gaugeSpec === 'string' ? gaugeSpec : gaugeSpec.type;
  switch (type) {
    case 'asi': return drawAirspeed(ctx, state.iasKmh || 0, pack);
    case 'ai': return drawAttitude(ctx, state.pitchDeg || 0, state.rollDeg || 0);
    case 'alt': return drawAltimeter(ctx, state.y || 0, pack);
    case 'vsi': return drawVSI(ctx, state.vsMs || 0, pack);
    case 'turn': return drawTurnSlip(ctx, state.r || 0, state.betaDeg || 0);
    case 'hdg': return drawHeading(ctx, state.headingDeg || 0);
    case 'mp': return drawManifold(ctx, state.manifoldMmHg || 760);
    case 'rpm': return drawRPM(ctx, state.rpm || 0, pack);
    case 'cht': return drawCHT(ctx, state.chtC || 25);
    case 'emi3k': return drawEMI3K(ctx, state.oilTempC || 22, state.oilPressKg || 0, state.fuelPressKg || 0);
    case 'airpress': return drawAirPressure(ctx, state.mainAirKg || 0, state.emergAirKg || 0);
    case 'fuel_oil': return drawFuelOil(ctx, state.fuelKg || 0, state.oilTempC || 22, state.oilPressKg || 0, pack);
    case 'volts_amps': return drawVoltsAmps(ctx, Boolean(state.batteryOn || state.apuOn), Boolean(state.generatorOn || state.apuOn), Boolean(state.engineRunning || state.apuOn));
    case 'n1': return drawN1(ctx, state.n1Pct ?? state.rpm ?? 0);
    case 'egt': return drawEGT(ctx, state.egtC ?? state.chtC ?? 25, '排气 EGT');
    case 'itt': return drawEGT(ctx, state.ittC ?? state.chtC ?? 25, '涡轮 ITT');
    case 'tq': return drawTorqueNP(ctx, state.tqPct ?? 0, state.npPct ?? 0, Boolean(state.propBrakeOn));
    default: return drawAirspeed(ctx, state.iasKmh || 0, pack);
  }
}
