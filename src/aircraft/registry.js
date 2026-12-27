import { validateAircraftPack } from '../core/aircraftSchema.js';
import { CJ6A_PACK } from './cj6a/index.js';
import { C172S_PACK } from './c172s/index.js';
import { K8_PACK } from './k8/index.js';
import { ATR72_PACK } from './atr72/index.js';
import { B737_PACK } from './b737/index.js';
import { A320_PACK } from './a320/index.js';

const registry = new Map();

export function registerAircraft(rawPack) {
  const validated = validateAircraftPack(rawPack);
  registry.set(validated.id, validated);
  return validated;
}

export function getAircraft(id) {
  return registry.get(id) || registry.values().next().value;
}

export function listAircraft() {
  return Array.from(registry.values());
}

export function getDefaultAircraftId() {
  return 'cj6a';
}

// 注册全谱系 6 款代表机型（从军民初级活塞 → 涡扇军教 → 双发涡桨支线 → 波音/空客双发涡扇干线）
registerAircraft(CJ6A_PACK);
registerAircraft(C172S_PACK);
registerAircraft(K8_PACK);
registerAircraft(ATR72_PACK);
registerAircraft(B737_PACK);
registerAircraft(A320_PACK);
