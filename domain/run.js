import { study } from './study.js';
import { readScene } from './input.js';
import { render } from './raster.js';
import { probe } from './probe.js';
export function run(raw) {
  const scene = readScene(raw);
  if (raw.study !== undefined) return { input: raw, ...study(raw.study, scene) };
  return { input: raw, ...render(scene), rows: probe(scene) };
}
