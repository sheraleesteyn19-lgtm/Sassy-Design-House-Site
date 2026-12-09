const painting = BABYLON.MeshBuilder.CreatePlane("painting", {
  width: 3,
  height: 4
}, scene);

painting.position = new BABYLON.Vector3(0, 5, 45);

const artMat = new BABYLON.StandardMaterial("artMat", scene);
artMat.diffuseTexture = new BABYLON.Texture("your-metgala-image.jpg", scene);

painting.material = artMat;
