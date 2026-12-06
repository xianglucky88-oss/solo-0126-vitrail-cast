import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
const checks = {
  coverage() {
    const x=demo();
    const y=run(x);
    assert.equal(Object.values(y.counts).reduce((a,b)=>a+b),y.width*y.height*x.receiver.samples**2);
  },
  lead() {
    const a=demo();
    const b=structuredClone(a);
    b.window.lead=0;
    assert.ok(run(a).counts.铅缝>0);
    assert.equal(run(b).counts.铅缝,0);
  },
  projection() {
    const a=demo();
    const b=structuredClone(a);
    b.lamp.position[0]++;
    assert.notEqual(run(a).rows[4].窗面落点,run(b).rows[4].窗面落点);
  },
  zero() {
    const x=demo();
    x.lamp.power=0;
    const y=run(x);
    assert.ok(y.rgb.every(value=>value===y.rgb[0]));
  },
  convex() {
    const x=demo();
    const poly=x.window.panes[0].polygon;
    [poly[1],poly[2]]=[poly[2],poly[1]];
    assert.throws(()=>run(x),/凸多边形/);
  },
  plane() {
    const x=demo();
    x.lamp.position[2]=1;
    assert.throws(()=>run(x),/后方/);
  },
  framing() {
    const y=run(demo());
    assert.ok(y.counts.窗外>0);
    assert.ok(y.counts.玻片>0);
  },
  filtering() {
    const a=demo();
    const b=structuredClone(a);
    b.window.panes.forEach(p=>p.color=[0,0,0]);
    const one=run(a).rgb;
    const two=run(b).rgb;
    assert.ok(one.some((x,i)=>x>two[i]));
    assert.ok(one.every((x,i)=>x>=two[i]));
  },
  quality() {
    const a=demo();
    const b=structuredClone(a);
    b.receiver.samples=1;
    assert.notDeepEqual(run(a).rgb,run(b).rgb);
  },
  dimensions() {
    const x=demo();
    x.receiver.width=27;
    x.receiver.height=18;
    assert.equal(run(x).rgb.length,27*18*3);
  },
};
const chosen = process.argv[2];
if (chosen && !Object.hasOwn(checks, chosen)) throw Error(`未知流程 ${chosen}`);
for (const [id, check] of Object.entries(checks)) {
  if (chosen && id !== chosen) continue;
  check();
  console.log(`流程通过 ${id}`);
}
