const windowPane = BABYLON.MeshBuilder.CreatePlane("window", {
  width: 4, height: 6
}, scene);

windowPane.position = new BABYLON.Vector3(-6, 5, 70);

const winMat = new BABYLON.StandardMaterial("winMat", scene);
winMat.diffuseColor = new BABYLON.Color3(0.7,0.8,1);
winMat.alpha = 0.5;
winMat.emissiveColor = new BABYLON.Color3(0.3,0.4,0.6);

windowPane.material = winMat;
