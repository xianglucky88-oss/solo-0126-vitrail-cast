export function edges(poly) { return poly.map((p, i) => [p, poly[(i + 1) % poly.length]]); }
export function contains(poly, [x, y]) {
  let hit = false;
  for (const [[ax, ay], [bx, by]] of edges(poly)) {
    if ((ay > y) !== (by > y) && x < ax + (y - ay) * (bx - ax) / (by - ay)) hit = !hit;
  }
  return hit;
}
