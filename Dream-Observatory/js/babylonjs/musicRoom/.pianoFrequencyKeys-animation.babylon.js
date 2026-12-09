scene.registerBeforeRender(()=>{

  analyser.getByteFrequencyData(dataArray);

  pianoKeys.forEach((key,i)=>{

    const level = dataArray[i*2] / 255;

    key.scaling.y = 1 + level * 3;

    key.material.emissiveColor = new BABYLON.Color3(
      level,
      level * 0.5,
      1
    );
  });
});
