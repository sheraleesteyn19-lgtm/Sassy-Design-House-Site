function createBellFlower(x,y,z){

  const stem = BABYLON.MeshBuilder.CreateTube(
    "stem",
    {
      path:[
        new BABYLON.Vector3(0,0,0),
        new BABYLON.Vector3(0,-3,0)
      ],
      radius:0.03
    },
    scene
  );

  stem.position = new BABYLON.Vector3(x,y,z);

  const flower = BABYLON.MeshBuilder.CreateSphere(
    "flower",
    { diameter:0.5 },
    scene
  );

  flower.position = new BABYLON.Vector3(x,y-3,z);

  const mat = new BABYLON.StandardMaterial("flowerMat", scene);

  mat.emissiveColor = new BABYLON.Color3(
    0.3,
    0.5,
    1
  );

  flower.material = mat;

  // nectar light
  const light = new BABYLON.PointLight(
    "nectarLight",
    flower.position,
    scene
  );

  light.diffuse = new BABYLON.Color3(
    1,
    0.9,
    0.5
  );

  light.intensity = 2;

  return flower;
}
