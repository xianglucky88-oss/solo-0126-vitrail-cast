import { inside } from './box.js';
import { contains } from './polygon.js';
import { segmentDistance } from './segment.js';
import { multiply } from './spectrum.js';
export function material(window, point) {
  if (!inside(window.rect, point)) return { color: [1, 1, 1], kind: '窗外' };
  const { rect, lead } = window;
  const [x, y] = point;
  const atFrame = Math.min(x - rect.x0, rect.x1 - x, y - rect.y0, rect.y1 - y) <= lead;
  if (lead > 0 && (atFrame || window.panes.some(p => p.edges.some(([a, b]) => segmentDistance(point, a, b) <= lead)))) return { color: [0, 0, 0], kind: '铅缝' };
  const panes = window.panes.filter(p => contains(p.poly, point));
  return { color: panes.reduce((value, pane) => multiply(value, pane.color), [1, 1, 1]), kind: panes.length ? '玻片' : '窗内空隙' };
}
