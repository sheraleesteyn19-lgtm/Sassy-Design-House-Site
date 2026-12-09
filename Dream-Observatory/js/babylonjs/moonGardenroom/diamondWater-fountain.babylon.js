const diamondWater = new BABYLON.ParticleSystem(
  "diamonds",
  800,
  scene
);

diamondWater.particleTexture =
  new BABYLON.Texture(
    "https://playground.babylonjs.com/textures/flare.png",
    scene
  );

diamondWater.color1 =
  new BABYLON.Color4(1,1,1,1);

diamondWater.color2 =
  new BABYLON.Color4(0.6,0.8,1,1);

diamondWater.minSize = 0.05;
diamondWater.maxSize = 0.15;

diamondWater.emitRate = 400;

diamondWater.start();
