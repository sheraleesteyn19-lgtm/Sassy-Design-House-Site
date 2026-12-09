const roomGlow = new BABYLON.PointLight(
  "roomGlow",
  new BABYLON.Vector3(0,8,130),
  scene
);

scene.registerBeforeRender(()=>{

  analyser.getByteFrequencyData(dataArray);

  let avg = dataArray.reduce((a,b)=>a+b,0) / dataArray.length / 255;

  roomGlow.intensity = 1 + avg * 4;

  roomGlow.diffuse = new BABYLON.Color3(
    0.5 + avg,
    0.2 + avg,
    1
  );
});
