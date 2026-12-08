const sky = BABYLON.MeshBuilder.CreateBox("sky", { size: 50 }, scene);

const skyMat = new BABYLON.StandardMaterial("skyMat", scene);
skyMat.backFaceCulling = false;
skyMat.diffuseColor = new BABYLON.Color3(0.4,0.5,0.9);
skyMat.emissiveColor = new BABYLON.Color3(1,0.4,0.2);

sky.material = skyMat;
