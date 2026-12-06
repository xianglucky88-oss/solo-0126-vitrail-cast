export function intersectWindow(light, target) {
  const t = -light[2] / (target[2] - light[2]);
  return [light[0] + t * (target[0] - light[0]), light[1] + t * (target[1] - light[1])];
}
