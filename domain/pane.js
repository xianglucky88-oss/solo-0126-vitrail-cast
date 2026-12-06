import { object } from './validation.js';
import { point } from './point.js';
import { spectrum } from './spectrum.js';
import { inside } from './box.js';
import { validateConvex } from './convex.js';
export function readPane(raw, rect) {
  object(raw, '玻片');
  if (typeof raw.id !== 'string' || !raw.id.trim() || raw.id.length > 40) throw Error('玻片需要名称');
  if (!Array.isArray(raw.polygon) || raw.polygon.length < 3 || raw.polygon.length > 12) throw Error('玻片顶点数需在 3 到 12 之间');
  const poly = raw.polygon.map(v => point(v, 2, '顶点'));
  if (!poly.every(v => inside(rect, v))) throw Error('玻片伸出窗框');
  validateConvex(poly);
  return { id: raw.id, poly, color: spectrum(raw.color, 1, '透射率') };
}
