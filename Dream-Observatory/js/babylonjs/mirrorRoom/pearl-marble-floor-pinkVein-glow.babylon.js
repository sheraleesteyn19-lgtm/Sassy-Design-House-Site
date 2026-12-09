const floor = BABYLON.MeshBuilder.CreateGround("mirrorFloor", {
  width: 14,
  height: 14
}, scene);

floor.position = new BABYLON.Vector3(0, 0, 70);

const floorMat = new BABYLON.StandardMaterial("pearlFloor", scene);
floorMat.diffuseColor = new BABYLON.Color3(1, 0.95, 0.97);
floorMat.emissiveColor = new BABYLON.Color3(0.1, 0.05, 0.08);

floor.material = floorMat;
