scene.registerBeforeRender(()=>{
  const t = Math.sin(performance.now()*0.001);

  cat.material.alpha = 0.5 + t * 0.5;
});
