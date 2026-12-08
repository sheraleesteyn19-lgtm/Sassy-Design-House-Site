const soulParticles = new BABYLON.ParticleSystem(
  "souls",
  500,
  scene
);

soulParticles.color1 =
  new BABYLON.Color4(0.7,1,1,0.3);

soulParticles.minSize = 0.2;
soulParticles.maxSize = 1;

soulParticles.emitRate = 150;

soulParticles.start();
