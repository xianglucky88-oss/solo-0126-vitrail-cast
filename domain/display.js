export function encode(linear) {
  const t = Math.min(1, Math.max(0, linear));
  return Math.round(255 * (t <= 0.0031308 ? 12.92 * t : 1.055 * t ** (1 / 2.4) - 0.055));
}
