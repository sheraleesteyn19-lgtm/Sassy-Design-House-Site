const podium = BABYLON.MeshBuilder.CreateCylinder("podium", {
  diameter:2, height:2
}, scene);

podium.position = new BABYLON.Vector3(0,1,136);

const snow = new BABYLON.ParticleSystem("snow", 200, scene);
snow.emitter = podium;

snow.color1 = new BABYLON.Color4(1,1,1,1);
snow.minSize = 0.1;
snow.maxSize = 0.3;

snow.emitRate = 80;
snow.start();
