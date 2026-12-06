import { intersectWindow } from './ray.js';
import { material } from './material.js';
import { irradiance } from './falloff.js';
import { multiply } from './spectrum.js';
export function shade(scene, point) {
  const hit = intersectWindow(scene.lamp.position, point);
  const glass = material(scene.window, hit);
  const incident = irradiance(scene.lamp, point);
  return { hit, kind: glass.kind, linear: multiply(glass.color, scene.lamp.color).map(x => x * incident + scene.ambient) };
}
