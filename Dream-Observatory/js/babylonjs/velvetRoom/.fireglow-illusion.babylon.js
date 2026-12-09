const fireLight = new BABYLON.PointLight(
  "fireLight",
  new BABYLON.Vector3(0, 2, 45),
  scene
);

fireLight.diffuse = new BABYLON.Color3(1, 0.5, 0.2);
fireLight.intensity = 1.5;
