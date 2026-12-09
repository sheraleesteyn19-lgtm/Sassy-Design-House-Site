const smoke = new BABYLON.ParticleSystem("smoke", 400, scene);

smoke.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/cloud.png",
  scene
);

smoke.emitter = new BABYLON.Vector3(0,2,130);

smoke.color1 = new BABYLON.Color4(0.5,0,1,0.3);
smoke.color2 = new BABYLON.Color4(0,1,1,0.3);

smoke.minSize = 2;
smoke.maxSize = 4;

smoke.emitRate = 50;

smoke.start();
