const butterflies = new BABYLON.ParticleSystem("butterflies", 300, scene);

butterflies.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/flare.png",
  scene
);

butterflies.emitter = piano;

butterflies.color1 = new BABYLON.Color4(1,0.8,0.2,1);
butterflies.color2 = new BABYLON.Color4(1,0.5,1,1);

butterflies.minSize = 0.2;
butterflies.maxSize = 0.5;

butterflies.emitRate = 80;

butterflies.start();
