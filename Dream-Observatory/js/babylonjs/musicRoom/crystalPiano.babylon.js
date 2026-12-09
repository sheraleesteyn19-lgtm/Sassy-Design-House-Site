const piano = BABYLON.MeshBuilder.CreateBox("piano", {
  width: 3, height: 1.2, depth: 2
}, scene);

piano.position = new BABYLON.Vector3(0,2,130);

const pianoMat = new BABYLON.StandardMaterial("pianoMat", scene);
pianoMat.diffuseColor = new BABYLON.Color3(0.8,0.9,1);
pianoMat.alpha = 0.6;
pianoMat.emissiveColor = new BABYLON.Color3(0.6,0.8,1);

piano.material = pianoMat;
