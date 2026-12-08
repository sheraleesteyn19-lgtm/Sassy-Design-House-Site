const bar = BABYLON.MeshBuilder.CreateBox("bar", {
  width:10, height:2, depth:2
}, scene);

bar.position = new BABYLON.Vector3(0,1,110);

const barMat = new BABYLON.StandardMaterial("barMat", scene);
barMat.diffuseColor = new BABYLON.Color3(0.1,0,0.2);
bar.material = barMat;
