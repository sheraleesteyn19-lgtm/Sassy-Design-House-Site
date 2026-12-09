const book = BABYLON.MeshBuilder.CreateBox("book", {
  width: 2,
  height: 0.3,
  depth: 1.5
}, scene);

book.position = new BABYLON.Vector3(0,3,70);

const bMat = new BABYLON.StandardMaterial("bMat", scene);
bMat.diffuseColor = new BABYLON.Color3(0.9,0.9,0.9);

book.material = bMat;
