import { edges } from './polygon.js';
export function validateConvex(poly) {
  const sign = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  const orientation = Math.sign(sign(poly[0], poly[1], poly[2]));
  if (!orientation || edges(poly).some(([a, b]) => poly.some(p => p !== a && p !== b && orientation * sign(a, b, p) <= 1e-9))) throw Error('玻片轮廓须依序构成严格凸多边形');
}
