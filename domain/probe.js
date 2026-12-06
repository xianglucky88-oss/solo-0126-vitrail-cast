import { shade } from './shade.js';
import { pointAt } from './subpixels.js';
export function probe(scene) {
  const { width, height } = scene.receiver;
  return [0.2, 0.5, 0.8].map(u => [0.2, 0.5, 0.8].map(v => {
    const item = shade(scene, pointAt(scene.receiver, u * width, v * height));
    return { 画幅位置: `${u} / ${v}`, 窗面落点: item.hit.map(a => a.toFixed(2)).join(' / '), 材质: item.kind, 线性光量: item.linear.map(a => a.toFixed(3)).join(' / ') };
  })).flat();
}
