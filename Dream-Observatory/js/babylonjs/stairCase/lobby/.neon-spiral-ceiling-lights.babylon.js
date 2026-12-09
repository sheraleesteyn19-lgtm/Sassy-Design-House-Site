function createNeonSpiral(colors, offsetX) {
  for (let i = 0; i < 20; i++) {
    const angle = i * 0.4;

    const x = Math.cos(angle) * 4 + offsetX;
    const z = Math.sin(angle) * 4 + 20;
    const y = 11;

    const light = new BABYLON.PointLight("n"+i, new BABYLON.Vector3(x,y,z), scene);

    const c = colors[i % colors.length];
    light.diffuse = new BABYLON.Color3(c[0], c[1], c[2]);
    light.intensity = 0.7;
  }
}

// left spiral (warm neon chaos)
createNeonSpiral([
  [1,0,0], [1,1,0], [0,1,0]
], -2);

// right spiral (cool neon dream)
createNeonSpiral([
  [0.7,0,1], [1,0,0.6], [0,1,1]
], 2);
