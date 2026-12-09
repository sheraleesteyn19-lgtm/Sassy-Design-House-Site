function createMirror(x, y, z, scale, color){
  const m = BABYLON.MeshBuilder.CreatePlane("mirror", {
    width: scale,
    height: scale * 1.2
  }, scene);

  m.position = new BABYLON.Vector3(x, y, z);

  const mat = new BABYLON.StandardMaterial("mirrorMat", scene);
  mat.diffuseColor = new BABYLON.Color3(0.8,0.9,1);
  mat.specularColor = new BABYLON.Color3(1,1,1);
  mat.alpha = 0.6;

  m.material = mat;

  // frame
  const frame = BABYLON.MeshBuilder.CreateBox("frame", {
    width: scale+0.2,
    height: scale*1.2+0.2,
    depth: 0.1
  }, scene);

  frame.position = new BABYLON.Vector3(x, y, z-0.05);

  const fMat = new BABYLON.StandardMaterial("fMat", scene);
  fMat.diffuseColor = color;

  frame.material = fMat;
}

// scatter mirrors
for(let i=-4;i<=4;i+=2){
  createMirror(i, 4, 75, 1.5, new BABYLON.Color3(Math.random(),Math.random(),Math.random()));
}
