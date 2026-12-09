const ceilingKeys = BABYLON.MeshBuilder.CreatePlane("keys", {
  width: 12,
  height: 12
}, scene);

ceilingKeys.position = new BABYLON.Vector3(0,10,130);

const keyMat = new BABYLON.StandardMaterial("keyMat", scene);
keyMat.emissiveColor = new BABYLON.Color3(0.5,0.5,1);

ceilingKeys.material = keyMat;

// wave animation
scene.registerBeforeRender(()=>{
  ceilingKeys.rotation.z += 0.001;
});
