import { formatSpeed, formatAlt, formatVS } from '../core/units.js';
import { getCanvasSize } from '../core/canvasDpr.js';

const NEAR = 1.5;

function worldToCamera(wx, wy, wz, cam) {
  const dx = wx - cam.x;
  const dy = wy - cam.y;
  const dz = wz - cam.z;

  const f1 = dx * cam.sinPsi - dz * cam.cosPsi;
  const r1 = dx * cam.cosPsi + dz * cam.sinPsi;
  const u1 = dy;

  const f2 = f1 * cam.cosTheta + u1 * cam.sinTheta;
  const u2 = -f1 * cam.sinTheta + u1 * cam.cosTheta;
  const r2 = r1;

  const r3 = r2 * cam.cosPhi - u2 * cam.sinPhi;
  const u3 = r2 * cam.sinPhi + u2 * cam.cosPhi;
  const f3 = f2;

  return { r: r3, u: u3, f: f3 };
}

function clipPolyNear(pts) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const aIn = a.f >= NEAR;
    const bIn = b.f >= NEAR;
    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = (NEAR - a.f) / (b.f - a.f);
      out.push({ r: a.r + (b.r - a.r) * t, u: a.u + (b.u - a.u) * t, f: NEAR });
    } else if (!aIn && bIn) {
      const t = (NEAR - a.f) / (b.f - a.f);
      out.push({ r: a.r + (b.r - a.r) * t, u: a.u + (b.u - a.u) * t, f: NEAR });
      out.push(b);
    }
  }
  return out;
}

function project(pt, cx, cy, focal) {
  return {
    x: cx + (pt.r / pt.f) * focal,
    y: cy - (pt.u / pt.f) * focal,
  };
}

function drawWorldQuad(ctx, corners, cam, cx, cy, focal, fillStyle, strokeStyle = null) {
  const camPts = corners.map(([wx, wy, wz]) => worldToCamera(wx, wy, wz, cam));
  const clipped = clipPolyNear(camPts);
  if (clipped.length < 3) return;
  ctx.beginPath();
  clipped.forEach((p, idx) => {
    const s = project(p, cx, cy, focal);
    if (idx === 0) ctx.moveTo(s.x, s.y);
    else ctx.lineTo(s.x, s.y);
  });
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

export function renderWorldView(ctx, _rawW, _rawH, model, missionTracker, options = {}) {
  const { w, h } = getCanvasSize(ctx);
  const pack = model.pack;
  const rwy = pack.specs.runway;
  const showGates = options.showGates !== false;
  const cameraMode = options.cameraMode || 'cockpit'; // 'cockpit' | 'chase'
  const isChase = cameraMode === 'chase';

  const cx = w * 0.5;
  const cy = h * 0.48;
  const focal = Math.min(w, h) * 0.92;

  const fwdX = Math.sin(model.psi);
  const fwdZ = -Math.cos(model.psi);

  const camTheta = isChase ? (model.theta * 0.25 - 0.13) : model.theta;
  const camPhi = isChase ? (model.phi * 0.22) : model.phi;

  const cam = {
    x: isChase ? (model.x - fwdX * 22) : model.x,
    y: isChase ? Math.max(1.8, model.y + 5.2) : (model.y + 1.8),
    z: isChase ? (model.z - fwdZ * 22) : model.z,
    sinPsi: fwdX,
    cosPsi: Math.cos(model.psi),
    sinTheta: Math.sin(camTheta),
    cosTheta: Math.cos(camTheta),
    sinPhi: Math.sin(camPhi),
    cosPhi: Math.cos(camPhi),
  };

  ctx.save();

  // 1. 天空与大地
  const diag = Math.hypot(w, h) * 1.4;
  const horizonOffsetY = Math.tan(Math.max(-1.2, Math.min(1.2, camTheta))) * focal;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-camPhi);
  ctx.translate(0, horizonOffsetY);

  const skyGrad = ctx.createLinearGradient(0, -diag, 0, 0);
  skyGrad.addColorStop(0, '#0d274c');
  skyGrad.addColorStop(0.55, '#2563eb');
  skyGrad.addColorStop(1, '#9fd3f5');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-diag, -diag, diag * 2, diag);

  const gndGrad = ctx.createLinearGradient(0, 0, 0, diag);
  gndGrad.addColorStop(0, '#4f6d4c');
  gndGrad.addColorStop(0.2, '#3b5739');
  gndGrad.addColorStop(1, '#233622');
  ctx.fillStyle = gndGrad;
  ctx.fillRect(-diag, 0, diag * 2, diag);

  ctx.fillStyle = '#334d4a';
  ctx.beginPath();
  ctx.moveTo(-diag, 0);
  for (let x = -diag; x <= diag; x += 48) {
    const worldAngle = (x / focal) + model.psi;
    const peak = Math.sin(worldAngle * 5) * 14 + Math.cos(worldAngle * 11) * 8 + 18;
    ctx.lineTo(x, -Math.max(2, peak));
  }
  ctx.lineTo(diag, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-diag, 0);
  ctx.lineTo(diag, 0);
  ctx.stroke();
  ctx.restore();

  // 2. 地面农田参考网格
  const gridStep = 400;
  const baseGx = Math.floor(model.x / gridStep) * gridStep;
  const baseGz = Math.floor(model.z / gridStep) * gridStep;
  for (let gx = baseGx - 2400; gx <= baseGx + 2400; gx += gridStep) {
    for (let gz = baseGz - 2400; gz <= baseGz + 2400; gz += gridStep) {
      if ((Math.abs(gx + gz) / gridStep) % 2 === 0) {
        drawWorldQuad(
          ctx,
          [[gx, 0, gz], [gx + gridStep, 0, gz], [gx + gridStep, 0, gz + gridStep], [gx, 0, gz + gridStep]],
          cam, cx, cy, focal,
          'rgba(48, 82, 46, 0.35)',
          'rgba(100, 140, 95, 0.14)'
        );
      }
    }
  }

  // 3. 跑道 09/27
  const rwyLen = rwy.lengthM;
  const halfW = rwy.widthM * 0.5;
  drawWorldQuad(
    ctx,
    [[0, 0.02, -halfW], [rwyLen, 0.02, -halfW], [rwyLen, 0.02, halfW], [0, 0.02, halfW]],
    cam, cx, cy, focal, '#272d34', '#94a3b8'
  );

  for (let s = -16; s <= 16; s += 6.4) {
    drawWorldQuad(ctx, [[10, 0.04, s - 1.5], [48, 0.04, s - 1.5], [48, 0.04, s + 1.5], [10, 0.04, s + 1.5]], cam, cx, cy, focal, '#e2e8f0');
  }
  drawWorldQuad(ctx, [[220, 0.04, -13], [275, 0.04, -13], [275, 0.04, -6], [220, 0.04, -6]], cam, cx, cy, focal, '#f8fafc');
  drawWorldQuad(ctx, [[220, 0.04, 6], [275, 0.04, 6], [275, 0.04, 13], [220, 0.04, 13]], cam, cx, cy, focal, '#f8fafc');

  for (let cxPos = 80; cxPos < rwyLen - 60; cxPos += 60) {
    drawWorldQuad(ctx, [[cxPos, 0.04, -0.7], [cxPos + 30, 0.04, -0.7], [cxPos + 30, 0.04, 0.7], [cxPos, 0.04, 0.7]], cam, cx, cy, focal, '#f1f5f9');
  }

  // 4. PAPI 精密进近灯
  const distToAim = Math.max(10, 220 - model.x);
  const glideAngleDeg = Math.atan2(model.y, distToAim) * (180 / Math.PI);
  const papiThresholds = [3.5, 3.17, 2.83, 2.5];
  papiThresholds.forEach((degThresh, i) => {
    const pCam = worldToCamera(220, 1.2, -32 - i * 4.5, cam);
    if (pCam.f > NEAR && pCam.f < 4800) {
      const s = project(pCam, cx, cy, focal);
      const isWhite = glideAngleDeg >= degThresh;
      const rad = Math.max(3, Math.min(9, 1400 / pCam.f));
      ctx.beginPath();
      ctx.arc(s.x, s.y, rad, 0, Math.PI * 2);
      ctx.fillStyle = isWhite ? '#ffffff' : '#ef4444';
      ctx.shadowColor = isWhite ? '#e0f2fe' : '#ef4444';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });

  // 5. 空中引导环
  if (showGates && missionTracker && missionTracker.mission.waypoints) {
    missionTracker.mission.waypoints.forEach((wp, idx) => {
      if (idx < missionTracker.wpIndex) return;
      const isCurrent = idx === missionTracker.wpIndex;
      const pCam = worldToCamera(wp.x, wp.y, wp.z, cam);
      if (pCam.f > NEAR && pCam.f < 7500) {
        const s = project(pCam, cx, cy, focal);
        const screenR = Math.max(10, Math.min(180, (wp.r * 0.6 / pCam.f) * focal));
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, screenR, 0, Math.PI * 2);
        ctx.strokeStyle = isCurrent ? '#38bdf8' : 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = isCurrent ? 3.5 : 1.5;
        if (isCurrent) {
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 14;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        if (isCurrent) {
          ctx.fillStyle = '#e0f2fe';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`${wp.label} (${Math.round(pCam.f)}m)`, s.x, s.y - screenR - 8);
        }
        ctx.restore();
      }
    });
  }

  // 6. 座舱内第一人称视角 vs 机外第三人称追尾视角模型
  if (isChase) {
    drawChaseAircraftModel(ctx, w, h, model, pack, camPhi);
  } else {
    drawCockpitOverlay(ctx, w, h, model, pack);
  }

  // 7. 鼠标虚拟驾驶杆准星叠层 (Mouse Virtual Stick Reticle)
  if (options.mouseStick?.enabled) {
    drawMouseStickOverlay(ctx, w, h, options.mouseStick);
  }

  // 8. 自适应 HUD + 五边小地图
  drawMiniHUD(ctx, w, h, model, pack, isChase);
  drawMiniMap(ctx, w, h, model, missionTracker);

  ctx.restore();
}

function drawChaseAircraftModel(ctx, w, h, model, pack, camPhi) {
  const cx = w * 0.5;
  const cy = h * 0.62 - Math.max(-35, Math.min(45, model.theta * 85));
  const relRoll = model.phi - camPhi;
  const visual = pack.capabilities.airframeVisual;

  ctx.save();
  ctx.translate(cx, cy);

  // 地面投影阴影（高度越低越清晰，极富着陆拉平距离感！）
  if (model.y < 35) {
    const shadowAlpha = Math.max(0, 0.42 * (1 - model.y / 35));
    const shadowY = Math.min(85, 16 + model.y * 2.4);
    ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
    ctx.beginPath();
    ctx.ellipse(0, shadowY, 95, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.rotate(relRoll);

  if (visual === 'b737_airliner' || visual === 'a320_airliner') {
    const isAirbus = visual === 'a320_airliner';
    const accent = isAirbus ? '#0ea5e9' : '#2563eb';

    if (model.gearPos > 0.05) {
      const gLen = 24 * model.gearPos;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-34, 8); ctx.lineTo(-34, 8 + gLen);
      ctx.moveTo(34, 8); ctx.lineTo(34, 8 + gLen);
      ctx.moveTo(0, 10); ctx.lineTo(0, 10 + gLen * 0.92);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      [-34, 34, 0].forEach((wx) => {
        ctx.beginPath(); ctx.arc(wx, 9 + gLen, 5.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(-158, 12);
    ctx.lineTo(-24, 2);
    ctx.lineTo(24, 2);
    ctx.lineTo(158, 12);
    ctx.lineTo(158, 18);
    ctx.lineTo(22, 10);
    ctx.lineTo(-22, 10);
    ctx.lineTo(-158, 18);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-158, 14); ctx.lineTo(-165, -4);
    ctx.moveTo(158, 14); ctx.lineTo(165, -4);
    if (!isAirbus) {
      ctx.moveTo(-158, 16); ctx.lineTo(-162, 24);
      ctx.moveTo(158, 16); ctx.lineTo(162, 24);
    }
    ctx.stroke();

    if (model.speedbrakePos > 0.08) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-105, 5 - 10 * model.speedbrakePos, 48, 10 * model.speedbrakePos);
      ctx.fillRect(57, 5 - 10 * model.speedbrakePos, 48, 10 * model.speedbrakePos);
    }

    if (model.flapPos > 0.08) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-98, 12, 56, 7 * model.flapPos);
      ctx.fillRect(42, 12, 56, 7 * model.flapPos);
    }

    [-56, 56].forEach((ex) => {
      ctx.fillStyle = model.reverserActive ? '#f59e0b' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(ex, 16, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(ex, 16, 7.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-54, -2, 108, 5);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(-5, -4);
    ctx.lineTo(-2, -56);
    ctx.lineTo(3, -56);
    ctx.lineTo(6, -4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 23, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (visual === 'atr72_turboprop') {
    if (model.gearPos > 0.05) {
      const gLen = 19 * model.gearPos;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-18, 12); ctx.lineTo(-18, 12 + gLen);
      ctx.moveTo(18, 12); ctx.lineTo(18, 12 + gLen);
      ctx.moveTo(0, 13); ctx.lineTo(0, 13 + gLen);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      [-18, 18, 0].forEach((wx) => {
        ctx.beginPath(); ctx.arc(wx, 13 + gLen, 5, 0, Math.PI * 2); ctx.fill();
      });
    }

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-150, -18, 300, 8);
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(-150, -18, 18, 8);
    ctx.fillRect(132, -18, 18, 8);

    if (model.flapPos > 0.08) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-92, -10, 56, 7 * model.flapPos);
      ctx.fillRect(36, -10, 56, 7 * model.flapPos);
    }

    [-58, 58].forEach((ex, idx) => {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(ex, -13, 8, 0, Math.PI * 2);
      ctx.fill();

      const locked = idx === 1 && model.propBrakeOn;
      ctx.save();
      ctx.translate(ex, -13);
      if (!locked && model.npPct > 15) {
        ctx.fillStyle = 'rgba(203, 213, 225, 0.24)';
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.rotate(locked ? 0.3 : model.propAngle);
      for (let b = 0; b < 3; b++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillStyle = locked ? '#ef4444' : 'rgba(15, 23, 42, 0.55)';
        ctx.fillRect(-2, -23, 4, 46);
      }
      ctx.restore();
    });

    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.moveTo(-5, -8); ctx.lineTo(-3, -52); ctx.lineTo(3, -52); ctx.lineTo(5, -8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-48, -54, 96, 5);

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(0, 1, 20, 19, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (visual === 'k8_jet_trainer') {
    // 洪都 教-8 红白涂装后掠翼喷气教练机机外模型
    // 起落架 (随 gearPos 折收)
    if (model.gearPos > 0.05) {
      const gLen = 22 * model.gearPos;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-36, 6); ctx.lineTo(-36, 6 + gLen);
      ctx.moveTo(36, 6); ctx.lineTo(36, 6 + gLen);
      ctx.moveTo(0, 9); ctx.lineTo(0, 9 + gLen * 0.9);
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      [-36, 36, 0].forEach((wx) => {
        ctx.beginPath();
        ctx.arc(wx, 8 + gLen, 5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 机腹液压减速板 (展开时向下张开醒目红板)
    if (model.speedbrakePos > 0.08) {
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(-16, 8, 32, 12 * model.speedbrakePos);
    }

    // 微后掠下单翼（白底红翼尖）
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-125, 8);
    ctx.lineTo(-18, -2);
    ctx.lineTo(18, -2);
    ctx.lineTo(125, 8);
    ctx.lineTo(125, 14);
    ctx.lineTo(16, 7);
    ctx.lineTo(-16, 7);
    ctx.lineTo(-125, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(-125, 8, 22, 6);
    ctx.fillRect(103, 8, 22, 6);

    // 襟翼下偏提示
    if (model.flapPos > 0.1) {
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(-72, 10, 46, 5 * model.flapPos);
      ctx.fillRect(26, 10, 46, 5 * model.flapPos);
    }

    // 水平尾翼与高耸红白垂尾
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(-46, -4, 92, 5);
    ctx.beginPath();
    ctx.moveTo(-5, -2);
    ctx.lineTo(-2, -46);
    ctx.lineTo(3, -46);
    ctx.lineTo(6, -2);
    ctx.closePath();
    ctx.fill();

    // 机身与两侧进气道、气泡座舱盖
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(0, -11, 9, 8, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // 涡扇尾喷口与炽热尾焰（随 N1% 动态发光！）
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 3, 9, 0, Math.PI * 2);
    ctx.fill();
    if (model.engineRunning && model.n1Pct > 25) {
      const glow = Math.min(1, (model.n1Pct - 25) / 75);
      const grad = ctx.createRadialGradient(0, 3, 1, 0, 3, 9 + glow * 8);
      grad.addColorStop(0, '#fef08a');
      grad.addColorStop(0.45, `rgba(249, 115, 22, ${0.45 + glow * 0.5})`);
      grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 3, 9 + glow * 8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (visual === 'c172_high_wing_strut') {
    // 塞斯纳 172S 蓝白上单翼带翼撑杆 + 固定前三点起落架
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 10); ctx.lineTo(-30, 28);
    ctx.moveTo(14, 10); ctx.lineTo(30, 28);
    ctx.moveTo(0, 12); ctx.lineTo(0, 27);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    [-30, 30, 0].forEach((wx) => {
      ctx.beginPath(); ctx.arc(wx, 29, 4.5, 0, Math.PI * 2); ctx.fill();
    });

    // 翼撑杆
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-16, 8); ctx.lineTo(-70, -13);
    ctx.moveTo(16, 8); ctx.lineTo(70, -13);
    ctx.stroke();

    // 上单翼
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-124, -17, 248, 7);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-124, -17, 18, 7);
    ctx.fillRect(106, -17, 18, 7);

    if (model.flapPos > 0.08) {
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(-66, -10, 44, 6 * model.flapPos);
      ctx.fillRect(22, -10, 44, 6 * model.flapPos);
    }

    // 机身与尾翼
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-42, -2, 84, 4);
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(-3, -40, 6, 36);
  } else {
    // 南昌 初教-6甲 军绿下单翼带外翼上反角 + 动画收放起落架
    if (model.gearPos > 0.05) {
      const gLen = 22 * model.gearPos;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-38, 6); ctx.lineTo(-38, 6 + gLen);
      ctx.moveTo(38, 6); ctx.lineTo(38, 6 + gLen);
      ctx.moveTo(0, 8); ctx.lineTo(0, 8 + gLen * 0.9);
      ctx.stroke();
      ctx.fillStyle = '#111827';
      [-38, 38, 0].forEach((wx) => {
        ctx.beginPath(); ctx.arc(wx, 8 + gLen, 5, 0, Math.PI * 2); ctx.fill();
      });
    }

    // 标志性海鸥式外翼上反角下单翼
    ctx.fillStyle = '#2f5e48';
    ctx.beginPath();
    ctx.moveTo(-122, -2);
    ctx.lineTo(-42, 6);
    ctx.lineTo(42, 6);
    ctx.lineTo(122, -2);
    ctx.lineTo(122, 4);
    ctx.lineTo(42, 12);
    ctx.lineTo(-42, 12);
    ctx.lineTo(-122, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-122, -2, 16, 6);
    ctx.fillRect(106, -2, 16, 6);

    if (model.flapPos > 0.08) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-62, 12, 40, 6 * model.flapPos);
      ctx.fillRect(22, 12, 40, 6 * model.flapPos);
    }

    // 平尾、垂尾与座舱
    ctx.fillStyle = '#254b39';
    ctx.fillRect(-42, -3, 84, 5);
    ctx.fillRect(-3, -40, 6, 38);
    ctx.beginPath();
    ctx.ellipse(0, 1, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.ellipse(0, -10, 8, 7, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawCockpitOverlay(ctx, w, h, model, pack) {
  const cx = w * 0.5;
  const visual = pack.capabilities.airframeVisual;

  if (visual === 'b737_airliner' || visual === 'a320_airliner' || visual === 'atr72_turboprop') {
    const isAirbus = visual === 'a320_airliner';
    const isBoeing = visual === 'b737_airliner';
    const fmaColor = isAirbus ? '#38bdf8' : (isBoeing ? '#e879f9' : '#4ade80');

    ctx.save();
    ctx.fillStyle = '#141c24';
    ctx.fillRect(0, 0, w, 20);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx, 0); ctx.lineTo(cx, h * 0.80);
    ctx.moveTo(w * 0.05, 0); ctx.lineTo(0, h);
    ctx.moveTo(w * 0.95, 0); ctx.lineTo(w, h);
    ctx.stroke();

    const fpvY = h * 0.48 + Math.max(-55, Math.min(55, (model.aoaDeg || 0) * 2.0));
    ctx.strokeStyle = fmaColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, fpvY, 7, 0, Math.PI * 2);
    ctx.moveTo(cx - 18, fpvY); ctx.lineTo(cx - 7, fpvY);
    ctx.moveTo(cx + 7, fpvY); ctx.lineTo(cx + 18, fpvY);
    ctx.stroke();

    const glareColor = isAirbus ? '#1e2d3d' : (isBoeing ? '#292524' : '#1f2937');
    ctx.fillStyle = glareColor;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(w * 0.08, h * 0.79);
    ctx.lineTo(w * 0.92, h * 0.79);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isAirbus ? '#38bdf8' : '#64748b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (visual === 'k8_jet_trainer') {
    // 教-8 气泡式喷气座舱平显 (HUD) 玻璃支架与军绿光学准星！
    ctx.save();
    // HUD 组合玻璃框
    const hudW = 220;
    const hudH = 160;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.05)';
    ctx.fillRect(cx - hudW / 2, h * 0.48 - hudH * 0.55, hudW, hudH);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - hudW / 2, h * 0.48 - hudH * 0.55, hudW, hudH);

    // 喷气平显速度矢量圈 (Flight Path Marker)
    const fpmY = h * 0.48 + Math.max(-55, Math.min(55, (model.aoaDeg || 0) * 2.2));
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, fpmY, 7, 0, Math.PI * 2);
    ctx.moveTo(cx - 17, fpmY); ctx.lineTo(cx - 7, fpmY);
    ctx.moveTo(cx + 7, fpmY); ctx.lineTo(cx + 17, fpmY);
    ctx.moveTo(cx, fpmY - 7); ctx.lineTo(cx, fpmY - 13);
    ctx.stroke();

    // 下方流线黑灰遮光罩（无螺旋桨遮挡，视野极佳！）
    const glareGrad = ctx.createLinearGradient(cx, h * 0.80, cx, h);
    glareGrad.addColorStop(0, '#1f2937');
    glareGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = glareGrad;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, h);
    ctx.quadraticCurveTo(cx, h * 0.76, cx + w * 0.28, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
    return;
  }

  // 螺旋桨机型旋转桨盘
  const hubY = h * 0.88;
  const propR = Math.min(w, h) * 0.38;
  ctx.save();
  ctx.translate(cx, hubY);
  const discAlpha = model.rpm > 300 ? 0.16 : 0.05;
  ctx.beginPath();
  ctx.arc(0, 0, propR, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(180, 200, 210, ${discAlpha})`;
  ctx.fill();

  const bladeAlpha = model.rpm > 600 ? 0.22 : 0.72;
  ctx.rotate(model.propAngle);
  ctx.fillStyle = `rgba(25, 32, 38, ${bladeAlpha})`;
  ctx.fillRect(-7, -propR, 14, propR * 2);
  ctx.fillStyle = `rgba(250, 204, 21, ${bladeAlpha + 0.15})`;
  ctx.fillRect(-7, -propR, 14, 14);
  ctx.fillRect(-7, propR - 14, 14, 14);
  ctx.restore();

  if (visual === 'c172_high_wing_strut') {
    ctx.save();
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, w, 18);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.02, 18); ctx.lineTo(w * 0.12, h * 0.52);
    ctx.moveTo(w * 0.98, 18); ctx.lineTo(w * 0.88, h * 0.52);
    ctx.stroke();

    const cowlGrad = ctx.createLinearGradient(cx, h * 0.76, cx, h);
    cowlGrad.addColorStop(0, '#e2e8f0');
    cowlGrad.addColorStop(0.4, '#cbd5e1');
    cowlGrad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = cowlGrad;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, h);
    ctx.quadraticCurveTo(cx, h * 0.73, cx + w * 0.28, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  } else {
    if (pack.capabilities.wingGearPins) {
      const pinHeight = 26 * model.gearPos;
      if (pinHeight > 2) {
        [w * 0.14, w * 0.86].forEach((px) => {
          const py = h - 18;
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(px - 3, py - pinHeight, 6, pinHeight);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(px - 3, py - pinHeight * 0.65, 6, pinHeight * 0.3);
          ctx.strokeStyle = '#111';
          ctx.lineWidth = 1;
          ctx.strokeRect(px - 3, py - pinHeight, 6, pinHeight);
        });
      }
    }

    ctx.save();
    const cowlGrad = ctx.createLinearGradient(cx, h * 0.72, cx, h);
    cowlGrad.addColorStop(0, '#364d3e');
    cowlGrad.addColorStop(0.5, '#25372c');
    cowlGrad.addColorStop(1, '#15201a');
    ctx.fillStyle = cowlGrad;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.22, h);
    ctx.quadraticCurveTo(cx, h * 0.64, cx + w * 0.22, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4c6957';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 28, 32, 0.75)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(w * 0.18, 0); ctx.lineTo(w * 0.08, h);
    ctx.moveTo(w * 0.82, 0); ctx.lineTo(w * 0.92, h);
    ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 12, h * 0.48); ctx.lineTo(cx - 4, h * 0.48);
  ctx.moveTo(cx + 4, h * 0.48); ctx.lineTo(cx + 12, h * 0.48);
  ctx.moveTo(cx, h * 0.48 - 8); ctx.lineTo(cx, h * 0.48 - 3);
  ctx.stroke();
}

function drawMouseStickOverlay(ctx, w, h, ms) {
  const boxR = 54;
  const ox = 72;
  const oy = h - 72;
  ctx.save();
  ctx.fillStyle = 'rgba(11, 16, 21, 0.58)';
  ctx.fillRect(ox - boxR, oy - boxR, boxR * 2, boxR * 2);
  ctx.strokeStyle = ms.dragging ? '#38bdf8' : 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(ox - boxR, oy - boxR, boxR * 2, boxR * 2);

  // 十字中心线
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.beginPath();
  ctx.moveTo(ox - boxR, oy); ctx.lineTo(ox + boxR, oy);
  ctx.moveTo(ox, oy - boxR); ctx.lineTo(ox, oy + boxR);
  ctx.stroke();

  const dotX = ox + (ms.roll || 0) * (boxR - 8);
  const dotY = oy + (ms.pitch || 0) * (boxR - 8); // 下拉 pitch>0 抬头
  ctx.beginPath();
  ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
  ctx.fillStyle = ms.dragging ? '#38bdf8' : '#94a3b8';
  ctx.fill();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(ms.dragging ? '鼠标控杆中' : '拖拽画面控杆', ox, oy - boxR - 5);
  ctx.restore();
}

function drawMiniHUD(ctx, w, h, model, pack, isChase) {
  const u = pack.units;
  const caps = pack.capabilities;
  const hasWind = (model.weather?.windSpeedMs || 0) > 0.2;
  const boxH = hasWind ? 86 : 70;

  ctx.save();
  ctx.fillStyle = 'rgba(11, 16, 21, 0.76)';
  ctx.fillRect(10, 10, 275, boxH);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 10, 275, boxH);

  const hdg = Math.round((model.psi * 180 / Math.PI + 360) % 360);
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText(`空速 ${formatSpeed(model.iasKmh, u.speed)}`, 20, 30);
  ctx.fillStyle = '#4ade80';
  ctx.fillText(`高度 ${formatAlt(model.y, u.altitude)}`, 150, 30);

  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(`航向 ${hdg.toString().padStart(3, '0')}°`, 20, 50);
  ctx.fillText(`升降 ${formatVS(model.vsMs, u.vs)}`, 115, 50);

  ctx.font = '11px monospace';
  ctx.fillStyle = '#94a3b8';
  const pwrTxt = caps.propulsionType === 'jet'
    ? `N1 ${Math.round(model.n1Pct)}%`
    : (caps.propulsionType === 'turboprop'
      ? (model.propBrakeOn ? 'HOTEL锁桨' : `TQ ${Math.round(model.tqPct)}%`)
      : `油门 ${Math.round(model.throttle * 100)}%`);
  const revTxt = model.reverserActive ? ' [反推REV!]' : '';
  const fbwTxt = model.alphaFloorActive ? ' [A.FLOOR!]' : '';
  const gearTxt = caps.retractableGear
    ? (model.gearPos >= 0.95 ? '轮:三绿' : model.gearPos <= 0.05 ? '轮:收' : '轮:动')
    : '固定轮';
  const sbTxt = caps.speedbrake && model.speedbrake ? ' | 扰流:开' : '';
  ctx.fillText(`${pwrTxt}${revTxt}${fbwTxt} | ${gearTxt} | 襟:${model.getFlapLabel().split(' ')[0]}${sbTxt}`, 20, 68);

  if (hasWind) {
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`🌬️ 风向 ${model.weather.windDirDeg}° / ${model.weather.windSpeedMs}m/s${model.weather.turbulence > 0 ? ' (乱流)' : ''}`, 20, 82);
  }

  // 右下视角标签
  ctx.fillStyle = 'rgba(11, 16, 21, 0.65)';
  ctx.fillRect(w - 135, h - 30, 125, 22);
  ctx.fillStyle = '#bae6fd';
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isChase ? '🎥 机外追尾视角 [C]' : '🎥 座舱第一视角 [C]', w - 72, h - 15);

  if (model.stalling || model.overspeed) {
    ctx.fillStyle = 'rgba(220, 38, 38, 0.88)';
    ctx.fillRect(w * 0.5 - 115, 16, 230, 32);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(model.stalling ? '⚠️ 失速！推杆加油门' : '⚠️ 超速！收油门减速', w * 0.5, 37);
  }
  ctx.restore();
}

function drawMiniMap(ctx, w, h, model, missionTracker) {
  const size = 128;
  const mx = w - size - 12;
  const my = 12;

  ctx.save();
  ctx.fillStyle = 'rgba(11, 16, 21, 0.78)';
  ctx.fillRect(mx, my, size, size);
  ctx.strokeStyle = 'rgba(74, 222, 128, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(mx, my, size, size);

  const rwyLen = model.pack.specs.runway.lengthM;
  const spanX = Math.max(6400, rwyLen * 3.5);
  const spanZ = Math.max(3300, rwyLen * 1.8);
  const mapX = (wx) => mx + ((wx + spanX * 0.42) / spanX) * size;
  const mapY = (wz) => my + ((wz + spanZ * 0.65) / spanZ) * size;

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(mapX(0), mapY(0));
  ctx.lineTo(mapX(rwyLen), mapY(0));
  ctx.stroke();

  if (missionTracker && missionTracker.mission.waypoints.length > 0) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    missionTracker.mission.waypoints.forEach((wp, i) => {
      const px = mapX(wp.x);
      const py = mapY(wp.z);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    missionTracker.mission.waypoints.forEach((wp, i) => {
      const px = mapX(wp.x);
      const py = mapY(wp.z);
      ctx.beginPath();
      ctx.arc(px, py, i === missionTracker.wpIndex ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = i < missionTracker.wpIndex ? '#22c55e' : i === missionTracker.wpIndex ? '#fbbf24' : '#38bdf8';
      ctx.fill();
    });
  }

  const ax = Math.max(mx + 6, Math.min(mx + size - 6, mapX(model.x)));
  const ay = Math.max(my + 6, Math.min(my + size - 6, mapY(model.z)));
  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(model.psi);
  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(4.5, 5);
  ctx.lineTo(0, 2.5);
  ctx.lineTo(-4.5, 5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px monospace';
  ctx.fillText('RWY 09 航迹图', mx + 6, my + size - 5);
  ctx.restore();
}
