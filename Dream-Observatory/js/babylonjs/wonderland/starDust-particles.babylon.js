const starDust = new BABYLON.ParticleSystem("stars", 300, scene);
starDust.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/flare.png", scene
);

starDust.emitter = hatterFloor;
starDust.minSize = 0.02;
starDust.maxSize = 0.1;
starDust.color1 = new BABYLON.Color4(1,1,1,1);
starDust.emitRate = 200;
starDust.start();
