const petals = new BABYLON.ParticleSystem("petals", 200, scene);

petals.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/flare.png",
  scene
);

petals.emitter = rose;

petals.minEmitBox = new BABYLON.Vector3(-0.2, 0, -0.2);
petals.maxEmitBox = new BABYLON.Vector3(0.2, 0, 0.2);

petals.color1 = new BABYLON.Color4(0.6, 0, 0.8, 1);
petals.color2 = new BABYLON.Color4(0.8, 0.2, 1, 1);

petals.minSize = 0.1;
petals.maxSize = 0.3;

petals.minLifeTime = 2;
petals.maxLifeTime = 4;

petals.emitRate = 20;

petals.gravity = new BABYLON.Vector3(0, -1, 0);

petals.direction1 = new BABYLON.Vector3(-0.5, -1, -0.5);
petals.direction2 = new BABYLON.Vector3(0.5, -1, 0.5);

petals.start();
