import { box } from './box.js';
import { readPane } from './pane.js';
import { edges } from './polygon.js';
import { within, object } from './validation.js';
export function readWindow(value) {
  object(value, '窗');
  const rect = box(value.bounds, '窗框');
  if (!Array.isArray(value.panes) || value.panes.length > 32) throw Error('最多使用 32 片玻璃');
  const panes = value.panes.map(p => readPane(p, rect)).map(p => ({ ...p, edges: edges(p.poly) }));
  if (new Set(panes.map(p => p.id)).size !== panes.length) throw Error('玻片名称不能重复');
  return { rect, lead: within(value.lead, 0, 3, '铅缝半宽'), panes };
}
