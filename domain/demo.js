export function demo() {
  return { version: 1, ambient: 0.012, lamp: { position: [-0.6, 0.85, -5], power: 170, color: [1, 0.9, 0.73] },
    receiver: { bounds: [-6, -4, 6, 4], depth: 2.5, width: 144, height: 96, samples: 2 },
    window: { bounds: [-3.8, -2.55, 3.8, 2.55], lead: 0.065, panes: [
      { id: '朱砂', polygon: [[-3.8,-2.55],[0,-2.55],[0,0],[-3.8,2.55]], color: [0.9,0.12,0.065] },
      { id: '琥珀', polygon: [[-3.8,2.55],[0,0],[0,2.55]], color: [0.92,0.53,0.1] },
      { id: '石绿', polygon: [[0,-2.55],[3.8,-2.55],[3.8,2.55],[0,0]], color: [0.12,0.8,0.38] },
      { id: '海蓝', polygon: [[0,0],[3.8,2.55],[0,2.55]], color: [0.07,0.35,0.94] },
    ] },
  };
}
