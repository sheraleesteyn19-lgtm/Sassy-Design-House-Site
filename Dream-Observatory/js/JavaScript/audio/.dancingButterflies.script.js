scene.registerBeforeRender(() => {

  analyser.getByteFrequencyData(dataArray);

  let mids = dataArray[25] / 255;

  butterflies.emitRate = 50 + mids * 200;

  piano.scaling.y = 1 + mids * 0.1;
});
