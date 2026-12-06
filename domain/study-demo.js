import { demo } from './demo.js';
export function studyDemo() {
  const x = demo();
  x.receiver = { ...x.receiver, width: 96, height: 64, samples: 2 };
  x.study = { lights: [{ ...x.lamp, radius: 0.8, samples: 3 }, { position: [2,1,-4], color: [0.35,0.7,1], power: 100, radius: 0.5, samples: 3 }], screens: [ { bounds: [-1,-3,0.3,1], depth: 1.2, transmission: 0 }, { bounds: [-0.2,-1,3,2], depth: 1.9, transmission: 0.5 } ] };
  return x;
}
