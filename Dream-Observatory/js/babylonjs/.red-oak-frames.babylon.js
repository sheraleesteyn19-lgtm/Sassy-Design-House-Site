const room = BABYLON.MeshBuilder.CreateBox("neoRoom", { size: 12 }, scene);
room.position = new BABYLON.Vector3(0, 6, 20);
room.isVisible = false;

// base material (dark backing)
const baseMat = new BABYLON.StandardMaterial("baseMat", scene);
baseMat.diffuseColor = new BABYLON.Color3(0.08, 0.05, 0.04); // oak tone shadow
room.material = baseMat;
