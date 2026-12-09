function tearScroll(){

  // fade scroll
  BABYLON.Animation.CreateAndStartAnimation(
    "fadeScroll",
    scroll.material,
    "alpha",
    60,
    30,
    1,
    0
  );

  // ash particles
  const ash = new BABYLON.ParticleSystem("ash", 150, scene);

  ash.particleTexture = new BABYLON.Texture(
    "https://playground.babylonjs.com/textures/flare.png",
    scene
  );

  ash.emitter = scroll.position;

  ash.color1 = new BABYLON.Color4(0.2,0.2,0.2,1);
  ash.color2 = new BABYLON.Color4(0.5,0.5,0.5,1);

  ash.minSize = 0.1;
  ash.maxSize = 0.2;

  ash.emitRate = 300;

  ash.gravity = new BABYLON.Vector3(0, -2, 0);

  ash.minLifeTime = 1;
  ash.maxLifeTime = 2;

  ash.start();

  setTimeout(() => {
    ash.stop();
    scroll.dispose();
  }, 1000);
}
