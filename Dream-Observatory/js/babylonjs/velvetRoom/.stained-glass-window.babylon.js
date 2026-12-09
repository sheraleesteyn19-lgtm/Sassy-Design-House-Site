const windowPane = BABYLON.MeshBuilder.CreatePlane("window", {
  width: 3, height: 5
}, scene);

windowPane.position = new BABYLON.Vector3(-5, 4, 40);

const glassMat = new BABYLON.StandardMaterial("glassMat", scene);
glassMat.diffuseColor = new BABYLON.Color3(1,0.8,0.3);
glassMat.emissiveColor = new BABYLON.Color3(0.8,0.6,0.2);
glassMat.alpha = 0.7;

windowPane.material = glassMat;
