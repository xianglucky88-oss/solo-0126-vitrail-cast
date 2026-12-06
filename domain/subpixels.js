export function pointAt(receiver, x, y) {
  const { rect, width, height, depth } = receiver;
  return [rect.x0 + x * (rect.x1 - rect.x0) / width, rect.y1 - y * (rect.y1 - rect.y0) / height, depth];
}
export function grid(samples) {
  return Array.from({ length: samples ** 2 }, (_, i) => [(i % samples + 0.5) / samples, (Math.floor(i / samples) + 0.5) / samples]);
}
