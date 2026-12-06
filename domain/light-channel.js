import { intersectWindow } from './ray.js';
import { material } from './material.js';
import { irradiance } from './falloff.js';
import { screenRay } from './screen-ray.js';
export function lightChannel(scene, lamp, target, screens) {
  const glass = material(scene.window, intersectWindow(lamp.position, target));
  const screen = screenRay(lamp.position, target, screens);
  const incident = irradiance(lamp, target);
  const clear = glass.color.map((value, c) => value * lamp.color[c] * incident);
  return { kind: glass.kind, hits: screen.hits, transmission: screen.transmission, clear, linear: clear.map(value => value * screen.transmission) };
}
