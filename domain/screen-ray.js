import { inside } from './box.js';
export function screenRay(light, target, screens) {
  let transmission = 1;
  const hits = [];
  for (const [index, screen] of screens.entries()) {
    const t = (screen.depth - light[2]) / (target[2] - light[2]);
    if (t <= 0 || t >= 1) continue;
    const point = [light[0] + t * (target[0] - light[0]), light[1] + t * (target[1] - light[1])];
    if (!inside(screen.rect, point)) continue;
    hits.push(index);
    transmission *= screen.transmission;
    if (transmission === 0) break;
  }
  return { transmission, hits };
}
