const fountainMat = new BABYLON.PBRMaterial(
  "fountainMat",
  scene
);

fountainMat.metallic = 0.8;
fountainMat.roughness = 0.2;

fountainMat.albedoColor =
  new BABYLON.Color3(1,0.9,0.95);
