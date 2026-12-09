const stars = new BABYLON.ParticleSystem("stars", 200, scene);

stars.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/flare.png",
  scene
);

stars.emitter = book;

stars.color1 = new BABYLON.Color4(1,1,1,1);
stars.color2 = new BABYLON.Color4(1,0.9,0.7,1);

stars.emitRate = 30;
stars.minSize = 0.1;
stars.maxSize = 0.3;

stars.start();
