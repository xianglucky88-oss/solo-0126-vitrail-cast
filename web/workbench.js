import { pixels } from './pixels.js';
import { png } from './png.js';
export function mount(ui, read, submit) {
  const button = document.createElement('button');
  button.textContent = '灯向右移半格';
  button.addEventListener('click', () => {
    const current = read();
    if (!current) return;
    const scene = structuredClone(current.input);
    const lamp = scene.study?.lights[0] ?? scene.lamp;
    lamp.position[0] = Math.min(100, lamp.position[0] + 0.5);
    submit(scene);
  });
  ui.controls.append(button);
}
export function paint(ui, result) {
  pixels(ui.preview, result.width, result.height, result.rgb, 3);
  ui.view.textContent = Object.entries(result.counts).map(([k,v]) => `${k} ${v}`).join('　');
  return `${result.width} × ${result.height} · 每像素 ${result.input.receiver.samples ** 2} 个光路样本`;
}
export function saveAsset(ui) { png(ui.preview, 'vitrail-cast'); }
