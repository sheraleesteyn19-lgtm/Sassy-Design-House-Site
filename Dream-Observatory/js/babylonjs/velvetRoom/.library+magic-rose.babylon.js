const rose = BABYLON.MeshBuilder.CreateSphere("rose", {
  diameter: 0.8
}, scene);

rose.position = new BABYLON.Vector3(4,2,40);

const roseMat = new BABYLON.StandardMaterial("roseMat", scene);
roseMat.emissiveColor = new BABYLON.Color3(0.6,0,0.8);

rose.material = roseMat;
