export function segmentDistance([x, y], [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const q = dx * dx + dy * dy;
  const t = q ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / q)) : 0;
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}
