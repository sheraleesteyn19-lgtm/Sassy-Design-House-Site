const whisper = new BABYLON.Sound(
  "whisper",
  "audio/whispers.mp3",
  scene,
  null,
  {
    loop:true,
    autoplay:true,
    volume:0.2
  }
);
