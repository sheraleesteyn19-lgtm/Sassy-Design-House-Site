function createHexMirror(x, y, z) {
  const hex = BABYLON.MeshBuilder.CreateCylinder("hex", {
    diameter: 2,
    height: 0.2,
    tessellation: 6
  }, scene);

  hex.position = new BABYLON.Vector3(x, y, z);

  const mat = new BABYLON.StandardMaterial("mirror", scene);
  mat.diffuseColor = new BABYLON.Color3(0.6,0.7,0.8);
  mat.alpha = 0.5;
  mat.specularColor = new BABYLON.Color3(1,1,1);
  mat.emissiveColor = new BABYLON.Color3(0.1,0.2,0.3);

  hex.material = mat;
}

// grid of mirrors
for(let i=-2;i<=2;i++){
  for(let j=2;j<=8;j+=2){
    createHexMirror(i*2, j, 25);
  }
}
