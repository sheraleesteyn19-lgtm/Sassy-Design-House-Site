const spot = new BABYLON.SpotLight(
  "spot",
  new BABYLON.Vector3(0,10,20),
  new BABYLON.Vector3(0,-1,0),
  Math.PI/3,
  2,
  scene
);

spot.diffuse = new BABYLON.Color3(1,0.8,0.6);
spot.intensity = 1.5;
