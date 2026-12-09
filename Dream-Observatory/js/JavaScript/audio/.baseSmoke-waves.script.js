scene.registerBeforeRender(() => {

  analyser.getByteFrequencyData(dataArray);

  let bass = dataArray[5] / 255;

  smoke.emitRate = 50 + bass * 300;

  smoke.minSize = 2 + bass * 3;
});
