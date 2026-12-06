export function irradiance(light, [x, y, z]) {
  const d = Math.hypot(x - light.position[0], y - light.position[1], z - light.position[2]);
  const cosine = (z - light.position[2]) / d;
  return light.power * cosine / (4 * Math.PI * d ** 2);
}
