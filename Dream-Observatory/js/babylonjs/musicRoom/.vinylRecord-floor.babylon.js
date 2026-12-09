const vinylFloor = BABYLON.MeshBuilder.CreateGround("vinylFloor", {
  width: 14,
  height: 14
}, scene);

vinylFloor.position = new BABYLON.Vector3(0, 0, 130);

const vinylMat = new BABYLON.StandardMaterial("vinylMat", scene);
vinylMat.diffuseTexture = new BABYLON.Texture(
  "https://assets.babylonjs.com/environments/wood.jpg", scene
);

vinylFloor.material = vinylMat;

// subtle spin illusion
scene.registerBeforeRender(()=>{
  vinylFloor.rotation.y += 0.0005;
});
