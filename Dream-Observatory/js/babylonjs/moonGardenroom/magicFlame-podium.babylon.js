const magicFlames = new BABYLON.ParticleSystem(
  "magicFlames",
  500,
  scene
);

magicFlames.color1 =
  new BABYLON.Color4(0.4,0,1,1);

magicFlames.color2 =
  new BABYLON.Color4(0,0.5,1,1);

magicFlames.minSize = 0.5;
magicFlames.maxSize = 1.5;

magicFlames.emitRate = 200;

magicFlames.start();
