import { studyDemo } from '../domain/study-demo.js';
import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
const checks = {
  light_point_equivalence() {
    const x=studyDemo(); x.study.lights=[{...x.lamp,radius:0,samples:1}]; x.study.screens=[]; const a=run(x); delete x.study; assert.deepEqual(a.rgb,run(x).rgb);
  },
  light_blocked() {
    const x=studyDemo(); x.study.screens=[{bounds:[-100,-100,100,100],depth:1,transmission:0}]; const o=run(x); assert.ok(o.study.stats.every(s=>s.blocked===s.rays)); assert.ok(o.rgb.every(v=>v===o.rgb[0]));
  },
  light_layering() {
    const x=studyDemo(); x.study.screens=[{bounds:[-100,-100,100,100],depth:1,transmission:.5},{bounds:[-100,-100,100,100],depth:2,transmission:.5}]; const o=run(x); assert.ok(o.study.stats.every(s=>Math.abs(s.delivered/s.incident-.25)<1e-10));
  },
  light_energy() {
    const x=studyDemo(); const o=run(x); assert.ok(o.rgb.every((v,i)=>v<=o.study.unobstructed[i])); assert.ok(o.rgb.some((v,i)=>v<o.study.unobstructed[i]));
  },
  light_budget() {
    const x=studyDemo(); x.receiver.width=240; x.receiver.height=160; x.receiver.samples=3; x.study.lights=Array.from({length:4},()=>({...x.lamp,radius:1,samples:5})); assert.throws(()=>run(x),/预算/);
  },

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
