const hatterFloor = BABYLON.MeshBuilder.CreateGround("hatterFloor", {
  width: 16,
  height: 16
}, scene);

hatterFloor.position = new BABYLON.Vector3(0, 0, 100);

const floorMat = new BABYLON.StandardMaterial("floorMat", scene);
floorMat.diffuseColor = new BABYLON.Color3(0.02,0.02,0.05);
floorMat.emissiveColor = new BABYLON.Color3(0.1,0.1,0.2);

hatterFloor.material = floorMat;
