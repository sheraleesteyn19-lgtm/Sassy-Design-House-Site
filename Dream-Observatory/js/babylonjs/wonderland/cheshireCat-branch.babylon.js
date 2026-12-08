const branch = BABYLON.MeshBuilder.CreateCylinder("branch", {
  diameter:0.5, height:6
}, scene);

branch.rotation.z = Math.PI/4;
branch.position = new BABYLON.Vector3(-5,6,100);

const cat = BABYLON.MeshBuilder.CreateSphere("cat", { diameter:1 }, scene);
cat.position = new BABYLON.Vector3(-6,7,100);

const catMat = new BABYLON.StandardMaterial("catMat", scene);
catMat.emissiveColor = new BABYLON.Color3(0.6,0,1);

cat.material = catMat;

// tail animation
scene.registerBeforeRender(()=>{
  cat.rotation.y += 0.01;
});
