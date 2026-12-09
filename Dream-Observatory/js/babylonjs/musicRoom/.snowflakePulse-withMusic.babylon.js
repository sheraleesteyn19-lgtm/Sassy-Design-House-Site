scene.registerBeforeRender(()=>{

  analyser.getByteFrequencyData(dataArray);

  let highs = dataArray[100] / 255;

  snow.emitRate = 80 + highs * 400;

  podium.material.emissiveColor = new BABYLON.Color3(
    0.5 + highs,
    0.8 + highs,
    1
  );
});
