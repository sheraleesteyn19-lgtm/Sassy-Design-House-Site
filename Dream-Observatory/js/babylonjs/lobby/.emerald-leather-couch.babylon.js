function couch(x,z){
  const c = BABYLON.MeshBuilder.CreateBox("couch", {
    width:3, height:1, depth:1
  }, scene);

  c.position = new BABYLON.Vector3(x,0.5,z);

  const mat = new BABYLON.StandardMaterial("leather", scene);
  mat.diffuseColor = new BABYLON.Color3(0,0.4,0.2);
  mat.specularColor = new BABYLON.Color3(0.2,0.8,0.5);

  c.material = mat;
}

// L shape
couch(-2,17);
couch(-2,19);
couch(-1,19);
