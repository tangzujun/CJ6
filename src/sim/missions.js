import { formatSpeed, formatAlt } from '../core/units.js';

export class MissionTracker {
  constructor(aircraftPack, missionId = 'takeoff') {
    this.pack = aircraftPack;
    this.load(missionId);
  }

  load(missionId) {
    const list = this.pack.missions;
    this.mission = list.find((m) => m.id === missionId) || list[0];
    this.wpIndex = 0;
    this.completed = false;
    this.failed = false;
    this.failReason = '';
    this.hasLiftedOff = this.mission.preset !== 'runway_ready';
    this.gearRetractedAfterTakeoff = !this.pack.capabilities.retractableGear;
    this.maxStallSec = 0;
    this.overspeedSec = 0;
    this.scoreReport = null;
  }

  getActiveWaypoint() {
    if (!this.mission.waypoints || this.wpIndex >= this.mission.waypoints.length) return null;
    return this.mission.waypoints[this.wpIndex];
  }

  update(model, dt) {
    if (this.completed || this.failed) return null;

    if (model.crashed) {
      this.failed = true;
      this.failReason = model.crashReason || '飞机坠毁';
      this.scoreReport = {
        passed: false,
        grade: 'F',
        score: 0,
        title: '飞行中止（特情坠毁）',
        details: [this.failReason],
      };
      return { event: 'failed', report: this.scoreReport };
    }

    if (!model.onGround && model.y > 15) {
      this.hasLiftedOff = true;
    }
    if (this.hasLiftedOff && this.pack.capabilities.retractableGear && model.gearPos < 0.1) {
      this.gearRetractedAfterTakeoff = true;
    }
    if (model.stalling) this.maxStallSec += dt;
    if (model.overspeed) this.overspeedSec += dt;

    const wp = this.getActiveWaypoint();
    if (wp) {
      const dist = Math.hypot(model.x - wp.x, model.y - wp.y, model.z - wp.z);
      if (dist <= wp.r + 22) {
        this.wpIndex += 1;
        if (!this.mission.requiresLanding && this.wpIndex >= this.mission.waypoints.length) {
          this.completed = true;
          this.scoreReport = this.buildScoreReport(model);
          return { event: 'completed', report: this.scoreReport };
        }
        return { event: 'waypoint' };
      }
    }

    if (this.mission.requiresLanding && this.hasLiftedOff && model.lastTouchdown && model.onGround) {
      if (model.iasKmh < 30) {
        this.completed = true;
        this.scoreReport = this.buildScoreReport(model);
        return { event: 'completed', report: this.scoreReport };
      }
    }

    return null;
  }

  buildScoreReport(model) {
    const u = this.pack.units;
    const sp = this.pack.specs.speeds;
    let score = 100;
    const details = [];

    if (this.maxStallSec > 1.5) {
      const pen = Math.min(20, Math.round(this.maxStallSec * 4));
      score -= pen;
      details.push(`飞行中出现失速告警（-${pen}分），注意保持安全迎角与空速。`);
    } else {
      details.push('全程迎角控制良好，无危险失速。');
    }

    if (this.overspeedSec > 1.0) {
      score -= 10;
      details.push(`出现超速（>${formatSpeed(sp.vne, u.speed)}），扣 10 分。`);
    }

    if (this.mission.id === 'takeoff' && this.pack.capabilities.retractableGear) {
      if (this.gearRetractedAfterTakeoff) {
        details.push(`离地后及时收起起落架，符合 ${this.pack.meta.shortName} 标准起飞程序！`);
      } else {
        score -= 12;
        details.push('起飞离地后忘记收起起落架（按 G 键），扣 12 分。');
      }
    }

    if (this.mission.requiresLanding && model.lastTouchdown) {
      const td = model.lastTouchdown;
      if (!td.onRunway) {
        score -= 25;
        details.push('接地位置偏离跑道（冲出草坪），扣 25 分。');
      } else if (Math.abs(td.offsetZ) <= 8) {
        details.push(`跑道中心线对准极佳（偏差仅 ${Math.abs(td.offsetZ).toFixed(1)} 米）！`);
      } else {
        score -= 6;
        details.push(`跑道中心线略有偏离（偏差 ${Math.abs(td.offsetZ).toFixed(1)} 米），扣 6 分。`);
      }

      if (td.vsMs <= 1.5) {
        details.push(`丝滑轻柔接地（下降率 ${td.vsMs.toFixed(2)} m/s），堪称教科书级拉平！`);
      } else if (td.vsMs <= 3.0) {
        score -= 8;
        details.push(`接地略重（下降率 ${td.vsMs.toFixed(2)} m/s），拉平可再柔和些（-8分）。`);
      } else {
        score -= 18;
        details.push(`重着陆（下降率 ${td.vsMs.toFixed(2)} m/s），注意接地前柔和拉平（-18分）。`);
      }
    }

    score = Math.max(40, Math.min(100, score));
    const grade = score >= 92 ? 'S' : score >= 82 ? 'A' : score >= 70 ? 'B' : 'C';
    return {
      passed: true,
      grade,
      score,
      title: `${this.pack.meta.shortName} · ${this.mission.name} 完成！`,
      details,
    };
  }

  getInstructorHint(model) {
    const u = this.pack.units;
    const sp = this.pack.specs.speeds;
    const caps = this.pack.capabilities;

    if (model.crashed) {
      return { level: 'danger', text: `💥 ${model.crashReason} — 点击右上角“重置”再试一次！` };
    }
    if (this.completed) {
      return { level: 'success', text: `🎉 科目完成！评级 ${this.scoreReport?.grade || 'A'}（${this.scoreReport?.score || 95}分），干得漂亮！` };
    }
    if (model.alphaFloorActive) {
      return {
        level: 'warn',
        text: '🛡️ 空客电传【A.FLOOR 迎角保护激活】：迎角过大！计算机已自动输出满额 TOGA 推力并抑制抬头防止失速！请柔和推侧杆加速！',
      };
    }
    if (model.stalling) {
      return { level: 'danger', text: '⚠️ 失速警告！迎角过大！立即【推杆低头(W/↑)】并【加满油门(Shift)】恢复空速！' };
    }
    if (model.overspeed) {
      return { level: 'danger', text: `⚠️ 超速警告（>${formatSpeed(sp.vne, u.speed)}）！立即收小油门${caps.speedbrake ? '并按 [H] 打开减速板' : ''}减速！` };
    }

    // 特情训练智能引导
    if (model.failures?.engineOut) {
      const glideSpd = formatSpeed(sp.finalApproach * 1.05, u.speed);
      return {
        level: 'danger',
        text: `🚨 特情【空中发动机停车】：切勿死拉杆！请推杆保持最佳滑翔速度 ${glideSpd}${caps.speedbrake && model.speedbrake ? '（立刻按 H 收起减速板！）' : ''}，对准跑道实施无动力迫降！`,
      };
    }
    if (model.failures?.pneumaticLeak && caps.emergencyGearAir) {
      return {
        level: 'warn',
        text: `🚨 特情【主冷气漏气归零】：常规放轮已失效！进近时请先按 [G] 将起落架手柄置于放下位，再点击右侧【应急冷气放轮】！`,
      };
    }
    if (model.failures?.electricalFail) {
      return {
        level: 'warn',
        text: '🚨 特情【发电机失效】：当前仅靠蓄电池供电，请尽快返场五边着陆！',
      };
    }

    if (caps.cowlFlaps && model.chtC > (this.pack.specs.limits.chtMax - 3)) {
      return { level: 'warn', text: '🌡️ 汽缸头超温！请开大右侧【鱼鳞片】并适当减小油门降温。' };
    }
    if (!model.engineRunning) {
      return { level: 'warn', text: '发动机未运转！请检查燃油/混合比/点火，或点击“重置”回到开车就绪状态。' };
    }

    if (this.mission.id === 'takeoff' || (this.mission.id === 'pattern' && !this.hasLiftedOff)) {
      if (model.onGround) {
        if (caps.hotelModePropBrake && model.propBrakeOn) {
          return { level: 'danger', text: '⚠️ 螺旋桨刹车（PROP BRK 旅馆模式）仍处于锁死状态！请先在右侧操纵台解除【螺旋桨刹车】释放六叶桨！' };
        }
        if (caps.speedbrake && model.speedbrake) {
          return { level: 'warn', text: '👨‍✈️ 起飞警告：机腹减速板仍处于展开状态！请先按 [H] 收起减速板再推满油门！' };
        }
        if (model.throttle < 0.85) {
          return { level: 'info', text: '👨‍✈️ 教员提示：按住 [Shift] 或拖动右侧【油门杆】推满至 100%，开始跑道滑跑加速！' };
        }
        if (model.iasKmh < sp.rotate * 0.96) {
          return { level: 'info', text: `👨‍✈️ 滑跑加速中（${formatSpeed(model.iasKmh, u.speed)}），用 Q/E 稳住中线，达 ${formatSpeed(sp.rotate, u.speed)} 时柔和拉杆！` };
        }
        return { level: 'success', text: `👨‍✈️ 速度到位！轻按 [S / ↓] 或鼠标下拉柔和抬头，让 ${this.pack.meta.shortName} 轻盈离地！` };
      }
      if (caps.retractableGear && model.y > 25 && model.gearHandle === 1 && this.wpIndex < 2) {
        return { level: 'warn', text: `👨‍✈️ 已安全离地！按 [G] 键收起起落架，保持 ${formatSpeed(sp.bestClimb, u.speed)} 爬升穿越前方引导环！` };
      }
    }

    if (this.mission.requiresLanding && this.hasLiftedOff) {
      if (model.onGround && model.lastTouchdown) {
        const revHint = caps.reverseThrust && !model.reverserActive ? '按 [T] 开启反推装置，并' : '';
        return { level: 'success', text: `👨‍✈️ 漂亮接地！${revHint}按住 [B] 键刹车将油门收到底，刹停在跑道内即完成任务！` };
      }
      if (model.x > -3600 && model.x < 150 && Math.abs(model.z) < 350) {
        if (caps.retractableGear && model.gearPos < 0.95) {
          return { level: 'danger', text: `⚠️ 即将着陆！起落架还没放下！请减速至 ${formatSpeed(sp.maxGear, u.speed)} 以下${caps.speedbrake ? '（可按 H 开减速板）' : ''}并按 [G] 放轮查三绿！` };
        }
        if (model.y < 18 && model.y > 1) {
          return { level: 'success', text: '👨‍✈️ 进入拉平高度！收光油门，轻轻向后拉杆 [S/↓] 减缓下降率，让主轮轻柔接地！' };
        }
        const maxDetent = caps.flapDetents.length - 1;
        if (model.flapDetentIdx < maxDetent && model.iasKmh < sp.maxFlaps) {
          return { level: 'info', text: `👨‍✈️ 速度已低于 ${formatSpeed(sp.maxFlaps, u.speed)}，按 [V] 键放下着陆襟翼！参考 PAPI 灯保持 ${formatSpeed(sp.finalApproach, u.speed)}。` };
        }
        if (model.iasKmh > sp.finalApproach * 1.18) {
          return { level: 'warn', text: `👨‍✈️ 五边速度偏快（${formatSpeed(model.iasKmh, u.speed)}），请收油门${caps.speedbrake ? '或短开 [H] 减速板' : ''}降至 ${formatSpeed(sp.finalApproach, u.speed)}！` };
        }
        if (model.iasKmh < sp.touchdown * 0.98 && model.y > 15) {
          return { level: 'warn', text: `👨‍✈️ 进近速度偏慢（${formatSpeed(model.iasKmh, u.speed)}），柔和补一点油门防失速！` };
        }
        return { level: 'info', text: `👨‍✈️ 进近姿态很稳！保持 ${formatSpeed(sp.finalApproach, u.speed)} 对准跑道中线，盯紧 PAPI 两白两红。` };
      }
    }

    const wp = this.getActiveWaypoint();
    if (wp) {
      const distM = Math.round(Math.hypot(model.x - wp.x, model.z - wp.z));
      const altDiff = wp.y - model.y;
      const altAdvice = altDiff > 35 ? '柔和爬升' : altDiff < -35 ? '柔和下降' : '保持高度';
      return {
        level: 'info',
        text: `👨‍✈️ 目标环【${wp.label}】：距 ${distM}m | 目标高度 ${formatAlt(wp.y, u.altitude)}（${altAdvice}）| 当前空速 ${formatSpeed(model.iasKmh, u.speed)}`,
      };
    }

    return {
      level: 'info',
      text: `👨‍✈️ 自由飞行中：高度 ${formatAlt(model.y, u.altitude)} | 空速 ${formatSpeed(model.iasKmh, u.speed)} | 航向 ${Math.round((model.psi * 180 / Math.PI + 360) % 360)}°`,
    };
  }
}
