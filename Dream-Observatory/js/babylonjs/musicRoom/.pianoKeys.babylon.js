const pianoKeys = [];

for(let i=0;i<12;i++){

  const key = BABYLON.MeshBuilder.CreateBox("key", {
    width:0.3,
    height:0.1,
    depth:1
  }, scene);

  key.position = new BABYLON.Vector3(
    -1.8 + i * 0.32,
    2.5,
    130
  );

  const mat = new BABYLON.StandardMaterial("kMat", scene);
  mat.diffuseColor = new BABYLON.Color3(1,1,1);

  key.material = mat;

  pianoKeys.push(key);
}
