import { readStudy } from './light-study-input.js';
import { areaRaster } from './area-raster.js';
export function study(raw, scene) {
  const settings = readStudy(raw, scene);
  const { stats, unobstructed, ...image } = areaRaster(scene, settings);
  const rows = stats.map((s,i) => ({ 光源: i+1, 光线: s.rays, 全遮挡: s.blocked, 部分透射: s.partial, 能量保留: s.incident ? (s.delivered/s.incident).toFixed(4) : '—' }));
  return { ...image, rows, study: { summary: `${stats.length} 盏面光源、${settings.screens.length} 层遮挡面`, stats, unobstructed, rows } };
}
