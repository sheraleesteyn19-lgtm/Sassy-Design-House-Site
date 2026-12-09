const pinkLight = new BABYLON.PointLight(
  "pink",
  new BABYLON.Vector3(2, 6, 2),
  scene
);
pinkLight.diffuse = new BABYLON.Color3(1, 0, 0.6);
pinkLight.intensity = 1.2;

const cyanLight = new BABYLON.PointLight(
  "cyan",
  new BABYLON.Vector3(-2, 6, -2),
  scene
);
cyanLight.diffuse = new BABYLON.Color3(0, 1, 1);
cyanLight.intensity = 1.2;
