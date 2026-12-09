const fireBase = BABYLON.MeshBuilder.CreateBox("fireplace", {
  width: 4, height: 3, depth: 1
}, scene);

fireBase.position = new BABYLON.Vector3(0, 1.5, 45);

const fireMat = new BABYLON.StandardMaterial("fireMat", scene);
fireMat.diffuseColor = new BABYLON.Color3(0.05,0.05,0.05);
fireMat.emissiveColor = new BABYLON.Color3(0.2,0.1,0.05);

fireBase.material = fireMat;
