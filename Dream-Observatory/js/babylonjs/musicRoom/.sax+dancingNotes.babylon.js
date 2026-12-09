const sax = BABYLON.MeshBuilder.CreateCylinder("sax", {
  height:2, diameter:0.5
}, scene);

sax.position = new BABYLON.Vector3(3,2,130);

// music notes particles
const notes = new BABYLON.ParticleSystem("notes", 200, scene);

notes.particleTexture = new BABYLON.Texture(
  "https://playground.babylonjs.com/textures/flare.png",
  scene
);

notes.emitter = sax;

notes.color1 = new BABYLON.Color4(1,0,1,1);
notes.color2 = new BABYLON.Color4(0,1,1,1);

notes.direction1 = new BABYLON.Vector3(-1,1,0);
notes.direction2 = new BABYLON.Vector3(1,1,0);

notes.emitRate = 60;
notes.start();
