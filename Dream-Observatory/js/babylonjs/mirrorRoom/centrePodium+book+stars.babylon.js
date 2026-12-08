const podium = BABYLON.MeshBuilder.CreateCylinder("podium", {
  diameter: 2,
  height: 2
}, scene);

podium.position = new BABYLON.Vector3(0,1,70);

const pMat = new BABYLON.StandardMaterial("pMat", scene);
pMat.diffuseColor = new BABYLON.Color3(1,0.7,0.8);
pMat.alpha = 0.6;

podium.material = pMat;
