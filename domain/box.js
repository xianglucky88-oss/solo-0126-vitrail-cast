import { point } from './point.js';
export function box(value, label) {
  const [x0, y0, x1, y1] = point(value, 4, label);
  if (x0 >= x1 || y0 >= y1) throw Error(`${label}尺寸必须为正`);
  return { x0, y0, x1, y1 };
}
export function inside(rect, [x, y]) { return x >= rect.x0 && x <= rect.x1 && y >= rect.y0 && y <= rect.y1; }
