scene.registerBeforeRender(()=>{

  analyser.getByteFrequencyData(dataArray);

  let treble = dataArray[60] / 255;

  notes.emitRate = 40 + treble * 300;

  sax.rotation.z = Math.sin(performance.now()*0.003) * 0.1;
});
