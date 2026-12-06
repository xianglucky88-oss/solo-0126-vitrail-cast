import { areaSamples } from './area-samples.js';
import { lightChannel } from './light-channel.js';
import { makeAccumulator, accumulate } from './light-accumulator.js';
import { pointAt, grid } from './subpixels.js';
import { encode } from './display.js';
export function areaRaster(scene, settings) {
  const { width, height, samples } = scene.receiver;
  const lamps = settings.lights.map(areaSamples);
  const stats = lamps.map(makeAccumulator);
  const rgb = new Uint8Array(width * height * 3);
  const unobstructed = new Uint8Array(rgb.length);
  const offsets = grid(samples);
  const counts = { 玻片: 0, 铅缝: 0, 窗内空隙: 0, 窗外: 0 };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const sum = [0,0,0], clear = [0,0,0];
      for (const [dx,dy] of offsets) {
        const target = pointAt(scene.receiver, x+dx, y+dy);
        lamps.forEach((group, i) => {
          for (const lamp of group) {
            const ray = lightChannel(scene, lamp, target, settings.screens);
            accumulate(stats[i], ray);
            counts[ray.kind]++;
            for (let c = 0; c < 3; c++) {
              sum[c] += ray.linear[c];
              clear[c] += ray.clear[c];
            }
          }
        });
      }
      for (let c = 0; c < 3; c++) {
        const index = (y * width + x) * 3 + c;
        rgb[index] = encode(scene.ambient + sum[c] / offsets.length);
        unobstructed[index] = encode(scene.ambient + clear[c] / offsets.length);
      }
    }
  }
  return { rgb, unobstructed, width, height, counts, stats };
}
