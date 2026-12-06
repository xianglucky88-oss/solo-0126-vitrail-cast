import { within } from './validation.js';
export function point(value, size, label) {
  if (!Array.isArray(value) || value.length !== size) throw Error(`${label}需要 ${size} 个坐标`);
  return value.map(x => within(x, -100, 100, label));
}
