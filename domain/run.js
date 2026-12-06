import { readScene } from './input.js';
import { render } from './raster.js';
import { probe } from './probe.js';
export function run(raw) {
  const scene = readScene(raw);
  return { input: raw, ...render(scene), rows: probe(scene) };
}
