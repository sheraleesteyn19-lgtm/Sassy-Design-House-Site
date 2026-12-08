const tank = BABYLON.MeshBuilder.CreateBox("tank", {
  width: 3,
  height: 8,
  depth: 1
}, scene);

tank.position = new BABYLON.Vector3(7,4,70);

const waterMat = new BABYLON.StandardMaterial("water", scene);
waterMat.diffuseColor = new BABYLON.Color3(0,0.3,0.5);
waterMat.alpha = 0.6;

tank.material = waterMat;
