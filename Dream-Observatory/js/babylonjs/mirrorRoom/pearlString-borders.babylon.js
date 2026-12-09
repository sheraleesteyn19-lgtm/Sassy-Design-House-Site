function pearlString(x){
  for(let i=0;i<15;i++){
    const p = BABYLON.MeshBuilder.CreateSphere("pearl", {
      diameter: 0.2
    }, scene);

    p.position = new BABYLON.Vector3(x, i*0.6, 70);

    const mat = new BABYLON.StandardMaterial("pMat", scene);
    mat.diffuseColor = new BABYLON.Color3(1,0.9,0.95);
    mat.specularColor = new BABYLON.Color3(1,1,1);

    p.material = mat;
  }
}

pearlString(-7);
pearlString(7);
