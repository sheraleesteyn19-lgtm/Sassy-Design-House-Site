const floor = BABYLON.MeshBuilder.CreateGround(
  "floor",
  { width: 8, height: 8 },
  scene
);

floor.position = new BABYLON.Vector3(0, 0, 20);

const floorMat = new BABYLON.StandardMaterial("floorMat", scene);
floorMat.emissiveColor = new BABYLON.Color3(0, 0.3, 0.5);

floor.material = floorMat;
