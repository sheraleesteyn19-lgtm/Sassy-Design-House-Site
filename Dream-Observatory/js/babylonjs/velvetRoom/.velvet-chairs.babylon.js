function chair(x,z){
  const seat = BABYLON.MeshBuilder.CreateBox("chair", {
    width:1.5, height:1, depth:1.5
  }, scene);

  seat.position = new BABYLON.Vector3(x,0.5,z);

  const mat = new BABYLON.StandardMaterial("velvet", scene);
  mat.diffuseColor = new BABYLON.Color3(0.5,0,0);

  seat.material = mat;
}

chair(-1.5,38);
chair(1.5,38);
