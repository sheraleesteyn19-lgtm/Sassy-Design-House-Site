const stage = BABYLON.MeshBuilder.CreateCylinder("stage", {
  diameter: 6,
  height: 1
}, scene);

stage.position = new BABYLON.Vector3(0, 0.5, 130);

const stageMat = new BABYLON.StandardMaterial("stageMat", scene);
stageMat.diffuseColor = new BABYLON.Color3(0,0,0.4);
stageMat.specularColor = new BABYLON.Color3(1,0.8,0.2);

stage.material = stageMat;
