import { readWindow } from './window.js';
import { readLamp } from './lamp.js';
import { readReceiver } from './receiver.js';
import { object, within } from './validation.js';
export function readScene(raw) {
  object(raw, '投光场景');
  if (raw.version !== 1) throw Error('仅支持投光场景版本 1');
  return { window: readWindow(raw.window), lamp: readLamp(raw.lamp), receiver: readReceiver(raw.receiver), ambient: within(raw.ambient, 0, 0.5, '环境光') };
}
