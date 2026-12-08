const mirrorRoom = BABYLON.MeshBuilder.CreateBox("mirrorRoom", { size: 16 }, scene);
mirrorRoom.position = new BABYLON.Vector3(0, 8, 70);
mirrorRoom.isVisible = false;

const baseMat = new BABYLON.StandardMaterial("baseMat", scene);
baseMat.diffuseColor = new BABYLON.Color3(0.95, 0.95, 0.97);

mirrorRoom.material = baseMat;
