const scroll = BABYLON.MeshBuilder.CreatePlane("scroll", {
  width: 2, height: 3
}, scene);

scroll.position = new BABYLON.Vector3(5,2,40);

const dt = new BABYLON.DynamicTexture("scrollTex", 512, scene);
dt.drawText("READ ME", null, 300, "bold 60px serif", "black");

const scrollMat = new BABYLON.StandardMaterial("scrollMat", scene);
scrollMat.diffuseTexture = dt;

scroll.material = scrollMat;
