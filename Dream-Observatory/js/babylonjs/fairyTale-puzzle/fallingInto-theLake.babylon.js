function fallIntoLake(){

  camera.attachPostProcess(
    new BABYLON.BlurPostProcess(
      "blur",
      new BABYLON.Vector2(1,1),
      10,
      1,
      camera
    )
  );

  BABYLON.Animation.CreateAndStartAnimation(
    "sink",
    camera,
    "position.y",
    60,
    120,
    camera.position.y,
    -8,
    0
  );
}
