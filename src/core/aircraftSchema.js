const REQUIRED_TOP_KEYS = [
  'id',
  'meta',
  'units',
  'capabilities',
  'specs',
  'presets',
  'cockpit',
  'lessons',
  'procedures',
  'missions',
  'quiz',
];

const REQUIRED_SPEED_KEYS = [
  'stallFlaps',
  'stallClean',
  'rotate',
  'liftoff',
  'bestClimb',
  'maxFlaps',
  'finalApproach',
  'touchdown',
  'vne',
];

export function withPackDefaults(pack) {
  const defaultTheme = {
    cockpitBg: '#1e2d28',
    cockpitBgLight: '#273b34',
    accent: '#38bdf8',
    badgeBg: 'linear-gradient(135deg, #1f513f, #2f7d5f)',
    badgeBorder: '#4ade80',
  };

  return {
    ...pack,
    meta: {
      ...pack.meta,
      theme: { ...defaultTheme, ...(pack.meta?.theme || {}) },
    },
    units: {
      speed: 'kmh',
      altitude: 'm',
      vs: 'ms',
      mp: 'mmHg',
      pressure: 'kgcm2',
      ...(pack.units || {}),
    },
    capabilities: {
      propulsionType: 'piston', // 'piston' | 'turboprop' | 'jet'
      engineCount: 1,
      apuSupported: false,
      hotelModePropBrake: false,
      conditionLever: false,
      reverseThrust: false,
      fbwProtection: false,
      speedbrake: false,
      retractableGear: false,
      wingGearPins: false,
      pneumaticSystem: false,
      emergencyGearAir: false,
      constantSpeedProp: false,
      mixtureControl: false,
      cowlFlaps: false,
      flapDetents: [0, 1],
      flapLabels: ['收上', '放下'],
      starterType: 'electric',
      brakeType: 'hydraulic',
      engineSoundProfile: 'flat4',
      airframeVisual: 'cj6_low_wing_radial',
      ...(pack.capabilities || {}),
    },
  };
}

export function validateAircraftPack(rawPack) {
  if (!rawPack || typeof rawPack !== 'object') {
    throw new Error('AircraftPack must be an object');
  }

  for (const key of REQUIRED_TOP_KEYS) {
    if (rawPack[key] === undefined || rawPack[key] === null) {
      throw new Error(`AircraftPack "${rawPack.id || 'unknown'}" is missing required field "${key}"`);
    }
  }

  if (typeof rawPack.id !== 'string' || !/^[a-z0-9_-]+$/i.test(rawPack.id)) {
    throw new Error(`Invalid AircraftPack id: "${rawPack.id}"`);
  }

  if (!rawPack.meta.name || !rawPack.meta.badge) {
    throw new Error(`AircraftPack "${rawPack.id}" meta must include name and badge`);
  }

  const sp = rawPack.specs;
  const hasPower = Boolean(sp.powerWatts || sp.maxThrustN);
  if (!sp.massKg || !sp.wingAreaM2 || !hasPower || !sp.speeds || !sp.aero) {
    throw new Error(`AircraftPack "${rawPack.id}" specs missing core physics parameters`);
  }
  for (const sk of REQUIRED_SPEED_KEYS) {
    if (typeof sp.speeds[sk] !== 'number') {
      throw new Error(`AircraftPack "${rawPack.id}" specs.speeds missing numeric "${sk}"`);
    }
  }

  if (!Array.isArray(rawPack.cockpit.gauges) || !Array.isArray(rawPack.cockpit.controls) || !Array.isArray(rawPack.cockpit.items)) {
    throw new Error(`AircraftPack "${rawPack.id}" cockpit must define gauges, controls, and items arrays`);
  }

  if (!Array.isArray(rawPack.lessons) || rawPack.lessons.length === 0) {
    throw new Error(`AircraftPack "${rawPack.id}" must include at least one lesson`);
  }
  if (!Array.isArray(rawPack.procedures) || rawPack.procedures.length === 0) {
    throw new Error(`AircraftPack "${rawPack.id}" must include at least one CPT procedure`);
  }
  if (!Array.isArray(rawPack.missions) || rawPack.missions.length === 0) {
    throw new Error(`AircraftPack "${rawPack.id}" must include at least one flight mission`);
  }
  if (!Array.isArray(rawPack.quiz) || rawPack.quiz.length === 0) {
    throw new Error(`AircraftPack "${rawPack.id}" must include at least one quiz question`);
  }

  return withPackDefaults(rawPack);
}
