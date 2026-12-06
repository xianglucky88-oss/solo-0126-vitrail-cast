export function makeAccumulator() {
  return { rays: 0, blocked: 0, partial: 0, incident: 0, delivered: 0, kinds: {}, screenHits: {} };
}
export function accumulate(stats, ray) {
  stats.rays++;
  stats.kinds[ray.kind] = (stats.kinds[ray.kind] ?? 0) + 1;
  if (ray.transmission === 0) stats.blocked++;
  else if (ray.transmission < 1) stats.partial++;
  stats.incident += ray.clear.reduce((a,b) => a+b, 0);
  stats.delivered += ray.linear.reduce((a,b) => a+b, 0);
  for (const index of ray.hits) stats.screenHits[index] = (stats.screenHits[index] ?? 0) + 1;
}
