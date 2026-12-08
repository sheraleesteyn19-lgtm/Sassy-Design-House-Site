function createSoul(x,z){

  const soul = BABYLON.MeshBuilder.CreatePlane(
    "soul",
    { size:2 },
    scene
  );

  soul.position = new BABYLON.Vector3(x,-5,z);

  soul.billboardMode =
    BABYLON.Mesh.BILLBOARDMODE_ALL;

  soul.material.alpha = 0.3;

  return soul;
}
