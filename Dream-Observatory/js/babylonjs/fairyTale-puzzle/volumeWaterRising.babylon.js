scene.registerBeforeRender(()=>{

  const dist = BABYLON.Vector3.Distance(
    camera.position,
    soulLake.position
  );

  whisper.setVolume(
    Math.max(0, 1 - dist / 20) * 0.3
  );
});
