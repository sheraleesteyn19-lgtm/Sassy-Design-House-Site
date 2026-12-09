const floor = BABYLON.MeshBuilder.CreateGround("velvetFloor", {
  width: 12,
  height: 12
}, scene);

floor.position = new BABYLON.Vector3(0, 0, 40);

const floorMat = new BABYLON.StandardMaterial("floorMat", scene);
floorMat.diffuseColor = new BABYLON.Color3(0.2, 0.1, 0.05);
floorMat.specularColor = new BABYLON.Color3(0.6, 0.6, 0.6);

floor.material = floorMat;
