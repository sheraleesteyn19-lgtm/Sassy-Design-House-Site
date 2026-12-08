function flamingo(x){
  const f = BABYLON.MeshBuilder.CreateCylinder("f", {height:6, diameter:0.5}, scene);
  f.position = new BABYLON.Vector3(x,3,100);

  const mat = new BABYLON.StandardMaterial("fMat", scene);
  mat.diffuseColor = new BABYLON.Color3(1,0.4,0.6);
  f.material = mat;

  // watch
  const watch = BABYLON.MeshBuilder.CreateSphere("watch", {diameter:0.5}, scene);
  watch.position = new BABYLON.Vector3(x,5,100);

  const wMat = new BABYLON.StandardMaterial("wMat", scene);
  wMat.diffuseColor = new BABYLON.Color3(1,0.8,0.2);
  watch.material = wMat;
}

flamingo(-5);
flamingo(5);
