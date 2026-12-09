function candle(x, z, color){
  const c = BABYLON.MeshBuilder.CreateCylinder("candle", {
    height: 1, diameter: 0.2
  }, scene);

  c.position = new BABYLON.Vector3(x, 2.5, z);

  const mat = new BABYLON.StandardMaterial("cMat", scene);
  mat.diffuseColor = color;

  c.material = mat;

  const flame = new BABYLON.PointLight("flame", c.position, scene);
  flame.diffuse = new BABYLON.Color3(1,0.7,0.3);
  flame.intensity = 0.8;
}

// center black + side reds
candle(-1,45,new BABYLON.Color3(0,0,0));
candle(0,45,new BABYLON.Color3(1,0,0));
candle(1,45,new BABYLON.Color3(1,0,0));
