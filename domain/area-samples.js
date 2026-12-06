export function areaSamples(light) {
  if (!light.radius || light.samples === 1) return [{ ...light }];
  // Equal-area deterministic polar stratification, with staggered angular rings.
  const count = light.samples ** 2;
  return Array.from({ length: count }, (_, i) => {
    const ring = Math.floor(i / light.samples);
    const r = light.radius * Math.sqrt((i + 0.5) / count);
    const angle = 2 * Math.PI * ((i % light.samples + (ring % 2) * 0.5) / light.samples);
    return { ...light, power: light.power / count, position: [light.position[0] + r * Math.cos(angle), light.position[1] + r * Math.sin(angle), light.position[2]] };
  });
}
