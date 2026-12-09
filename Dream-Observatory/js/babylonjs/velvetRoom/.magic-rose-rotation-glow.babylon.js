scene.registerBeforeRender(() => {
  const t = performance.now() * 0.002;

  rose.rotation.y += 0.01;
  rose.material.emissiveColor = new BABYLON.Color3(
    0.5 + Math.sin(t) * 0.1,
    0,
    0.8
  );
});
