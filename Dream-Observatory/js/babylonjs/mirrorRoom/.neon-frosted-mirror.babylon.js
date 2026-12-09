const room = BABYLON.MeshBuilder.CreateBox("mirrorRoom", { size: 10 }, scene);
room.position = new BABYLON.Vector3(0, 5, 20);
room.isVisible = false;

// 🪞 Frosted mirror material
const mirrorMat = new BABYLON.StandardMaterial("mirrorMat", scene);
mirrorMat.diffuseColor = new BABYLON.Color3(0.1, 0.1, 0.15);
mirrorMat.alpha = 0.6;
mirrorMat.emissiveColor = new BABYLON.Color3(0.2, 0.2, 0.3);

// subtle reflectivity illusion
mirrorMat.specularColor = new BABYLON.Color3(0.8, 0.8, 1);

room.material = mirrorMat;
