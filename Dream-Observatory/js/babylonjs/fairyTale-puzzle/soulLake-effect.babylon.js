const soulLake = BABYLON.MeshBuilder.CreateGround(
  "lake",
  { width:50, height:50 },
  scene
);

const lakeMat = new BABYLON.StandardMaterial("lakeMat", scene);

lakeMat.alpha = 0.7;
lakeMat.emissiveColor =
  new BABYLON.Color3(0,0.5,1);

soulLake.material = lakeMat;
