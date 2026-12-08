scene.registerBeforeRender(()=>{
  const t = performance.now()*0.003;

  hatter.rotation.y = Math.sin(t)*0.2;
});
