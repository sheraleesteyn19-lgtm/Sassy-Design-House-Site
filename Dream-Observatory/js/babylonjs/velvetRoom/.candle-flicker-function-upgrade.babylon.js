function candle(x, z, color){
  const c = BABYLON.MeshBuilder.CreateCylinder("candle", {
    height: 1, diameter: 0.2
  }, scene);

  c.position = new BABYLON.Vector3(x, 2.5, z);

  const mat = new BABYLON.StandardMaterial("cMat", scene);
  mat.diffuseColor = color;
  c.material = mat;

  const flame = new BABYLON.PointLight("flame", c.position, scene);
  flame.diffuse = new BABYLON.Color3(1,0.7,0.3);

  // ✨ flicker
  scene.registerBeforeRender(() => {
    const t = performance.now() * 0.003;
    flame.intensity = 0.6 + Math.sin(t + x) * 0.2;
  });
}
