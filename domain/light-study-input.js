import { readLamp } from './lamp.js';
import { box } from './box.js';
import { integer, object, within } from './validation.js';
export function readStudy(raw, scene) {
  object(raw, '多灯投影');
  if (!Array.isArray(raw.lights) || !raw.lights.length || raw.lights.length > 4) throw Error('需要一至四盏灯');
  const lights = raw.lights.map(item => ({ ...readLamp(item), radius: within(item.radius, 0, 4, '发光半径'), samples: integer(item.samples, 1, 5, '光源采样') }));
  if (!Array.isArray(raw.screens) || raw.screens.length > 12) throw Error('遮挡面最多十二个');
  const screens = raw.screens.map(item => ({ rect: box(item.bounds, '遮挡范围'), depth: within(item.depth, 0.001, scene.receiver.depth - 0.001, '遮挡深度'), transmission: within(item.transmission, 0, 1, '遮挡透射率') }));
  const work = scene.receiver.width * scene.receiver.height * scene.receiver.samples ** 2 * lights.reduce((sum, light) => sum + light.samples ** 2, 0);
  if (work > 2500000) throw Error('光线采样预算超限');
  return { lights, screens: screens.sort((a,b) => a.depth - b.depth), work };
}
