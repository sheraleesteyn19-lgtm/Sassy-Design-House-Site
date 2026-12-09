const podium = BABYLON.MeshBuilder.CreateCylinder("podium", {
  diameter: 2,
  height: 2
}, scene);

podium.position = new BABYLON.Vector3(0,1,20);

const glassMat = new BABYLON.StandardMaterial("glass", scene);
glassMat.diffuseColor = new BABYLON.Color3(1,0.7,0.8);
glassMat.alpha = 0.6;
glassMat.emissiveColor = new BABYLON.Color3(0.6,0.2,0.4);

podium.material = glassMat;

// floating text plane
const textPlane = BABYLON.MeshBuilder.CreatePlane("text", {
  size: 2
}, scene);

textPlane.position = new BABYLON.Vector3(0,3,20);

const dt = new BABYLON.DynamicTexture("dt", 512, scene);
dt.drawText("READ ME", null, 300, "bold 90px serif", "white");

const textMat = new BABYLON.StandardMaterial("textMat", scene);
textMat.diffuseTexture = dt;
textMat.emissiveColor = new BABYLON.Color3(1,0.8,0.6);

textPlane.material = textMat;
