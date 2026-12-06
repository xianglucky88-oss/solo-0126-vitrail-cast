import { box } from './box.js';
import { integer, object, within } from './validation.js';
export function readReceiver(raw) {
  object(raw, '接收面');
  return { rect: box(raw.bounds, '成像范围'), depth: within(raw.depth, 0.1, 100, '接收面深度'), width: integer(raw.width, 12, 240, '成像宽度'), height: integer(raw.height, 12, 160, '成像高度'), samples: integer(raw.samples, 1, 3, '子像素网格') };
}
