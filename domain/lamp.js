import { point } from './point.js';
import { spectrum } from './spectrum.js';
import { within, object } from './validation.js';
export function readLamp(raw) {
  object(raw, '光源');
  const position = point(raw.position, 3, '灯位');
  if (position[2] >= -0.1) throw Error('光源须位于窗面后方');
  return { position, power: within(raw.power, 0, 200, '光强'), color: spectrum(raw.color, 1, '光色') };
}
