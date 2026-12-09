scene.registerBeforeRender(() => {
  stars.direction1.x = Math.sin(performance.now() * 0.001) * 0.5;
  stars.direction2.x = -stars.direction1.x;
});
