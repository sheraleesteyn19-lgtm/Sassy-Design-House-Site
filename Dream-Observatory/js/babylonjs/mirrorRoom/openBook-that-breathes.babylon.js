scene.registerBeforeRender(() => {
  const t = performance.now() * 0.002;

  // hover
  book.position.y = 3 + Math.sin(t) * 0.2;

  // subtle open-close tilt
  book.rotation.x = Math.sin(t * 0.5) * 0.1;
});
