const neonLight = new BABYLON.PointLight("ambientGlow",
  new BABYLON.Vector3(0,10,70), scene);

scene.registerBeforeRender(() => {
  const t = performance.now() * 0.001;

  neonLight.diffuse = new BABYLON.Color3(
    0.5 + Math.sin(t) * 0.5,
    0.5 + Math.sin(t+2) * 0.5,
    0.5 + Math.sin(t+4) * 0.5
  );
});
