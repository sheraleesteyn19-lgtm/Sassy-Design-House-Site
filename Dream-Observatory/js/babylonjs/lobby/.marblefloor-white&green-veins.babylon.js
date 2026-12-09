const floor = BABYLON.MeshBuilder.CreateGround("floor", {
  width: 10,
  height: 10
}, scene);

floor.position = new BABYLON.Vector3(0,0,20);

const floorMat = new BABYLON.StandardMaterial("marble", scene);
floorMat.diffuseColor = new BABYLON.Color3(0.95,0.95,0.95);
floorMat.emissiveColor = new BABYLON.Color3(0.05,0.1,0.05);

floor.material = floorMat;
