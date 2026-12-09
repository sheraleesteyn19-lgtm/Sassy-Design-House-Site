const velvetRoom = BABYLON.MeshBuilder.CreateBox("velvetRoom", { size: 14 }, scene);
velvetRoom.position = new BABYLON.Vector3(0, 7, 40);
velvetRoom.isVisible = false;

const wallMat = new BABYLON.StandardMaterial("wallMat", scene);
wallMat.diffuseColor = new BABYLON.Color3(0.02, 0.02, 0.02);
wallMat.specularColor = new BABYLON.Color3(0.1, 0.1, 0.1);

velvetRoom.material = wallMat;
