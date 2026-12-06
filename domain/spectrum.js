import { within } from './validation.js';
export function spectrum(value, max, label) {
  if (!Array.isArray(value) || value.length !== 3) throw Error(`${label}需要三个颜色分量`);
  return value.map(x => within(x, 0, max, label));
}
export function multiply(a, b) { return a.map((x, i) => x * b[i]); }
