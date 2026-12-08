function mushroom(x,y,z,color){
  const cap = BABYLON.MeshBuilder.CreateSphere("cap", { diameter: 1.5 }, scene);
  cap.position = new BABYLON.Vector3(x,y,z);

  const mat = new BABYLON.StandardMaterial("mMat", scene);
  mat.diffuseColor = color;
  cap.material = mat;
}

// scatter
for(let i=0;i<20;i++){
  mushroom(
    (Math.random()-0.5)*12,
    Math.random()*6+1,
    105,
    Math.random()>0.5 ? new BABYLON.Color3(1,0,0) : new BABYLON.Color3(1,0.7,0.8)
  );
}
