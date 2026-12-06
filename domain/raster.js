import { shade } from './shade.js';
import { encode } from './display.js';
import { pointAt, grid } from './subpixels.js';
export function render(scene) {
  const { width, height, samples } = scene.receiver;
  const offsets = grid(samples);
  const rgb = new Uint8Array(width * height * 3);
  const counts = Object.fromEntries(['玻片','铅缝','窗内空隙','窗外'].map(key => [key, 0]));
  let index = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const sum = [0, 0, 0];
      for (const [dx, dy] of offsets) {
        const result = shade(scene, pointAt(scene.receiver, x + dx, y + dy));
        counts[result.kind] += 1;
        result.linear.forEach((v, i) => { sum[i] += v; });
      }
      for (const value of sum) rgb[index++] = encode(value / offsets.length);
    }
  }
  return { rgb, width, height, counts };
}
