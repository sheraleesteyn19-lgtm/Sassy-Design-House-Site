scene.registerBeforeRender(() => {
  const t = performance.now() * 0.002;

  fireLight.intensity = 1.3 + Math.sin(t * 3) * 0.2;
  fireLight.diffuse.r = 1;
  fireLight.diffuse.g = 0.4 + Math.sin(t * 2) * 0.1;
});
