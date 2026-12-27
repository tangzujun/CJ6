const KMH_PER_KT = 1.852;
const FT_PER_M = 3.28084;
const FPM_PER_MS = 196.8504;
const INHG_PER_MMHG = 1 / 25.4;
const PSI_PER_KGCM2 = 14.2233;

export function speedFromKmh(kmh, unit = 'kmh') {
  return unit === 'kt' ? kmh / KMH_PER_KT : kmh;
}

export function speedToKmh(val, unit = 'kmh') {
  return unit === 'kt' ? val * KMH_PER_KT : val;
}

export function speedUnitLabel(unit = 'kmh') {
  return unit === 'kt' ? 'kt' : 'km/h';
}

export function formatSpeed(kmh, unit = 'kmh', withUnit = true) {
  const v = Math.round(speedFromKmh(kmh, unit));
  return withUnit ? `${v} ${speedUnitLabel(unit)}` : `${v}`;
}

export function altFromM(meters, unit = 'm') {
  return unit === 'ft' ? meters * FT_PER_M : meters;
}

export function altUnitLabel(unit = 'm') {
  return unit === 'ft' ? 'ft' : 'm';
}

export function formatAlt(meters, unit = 'm', withUnit = true) {
  const v = Math.round(altFromM(meters, unit));
  return withUnit ? `${v} ${altUnitLabel(unit)}` : `${v}`;
}

export function vsFromMs(ms, unit = 'ms') {
  return unit === 'fpm' ? ms * FPM_PER_MS : ms;
}

export function vsUnitLabel(unit = 'ms') {
  return unit === 'fpm' ? 'fpm' : 'm/s';
}

export function formatVS(ms, unit = 'ms', withUnit = true) {
  const v = vsFromMs(ms, unit);
  const sign = v >= 0 ? '+' : '';
  const num = unit === 'fpm' ? `${sign}${Math.round(v)}` : `${sign}${v.toFixed(1)}`;
  return withUnit ? `${num} ${vsUnitLabel(unit)}` : num;
}

export function mpFromMmHg(mmHg, unit = 'mmHg') {
  return unit === 'inHg' ? mmHg * INHG_PER_MMHG : mmHg;
}

export function formatMP(mmHg, unit = 'mmHg') {
  if (unit === 'inHg') return `${mpFromMmHg(mmHg, 'inHg').toFixed(1)} inHg`;
  return `${Math.round(mmHg)} mmHg`;
}

export function pressFromKg(kg, unit = 'kgcm2') {
  return unit === 'psi' ? kg * PSI_PER_KGCM2 : kg;
}

export function formatPress(kg, unit = 'kgcm2') {
  if (unit === 'psi') return `${Math.round(pressFromKg(kg, 'psi'))} psi`;
  return `${kg.toFixed(1)} kg/cm²`;
}
