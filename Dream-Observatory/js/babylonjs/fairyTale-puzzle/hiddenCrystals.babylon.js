function revealCrystal(step){

  step.scaling = new BABYLON.Vector3(0,0,0);

  BABYLON.Animation.CreateAndStartAnimation(
    "grow",
    step,
    "scaling",
    60,
    30,
    new BABYLON.Vector3(0,0,0),
    new BABYLON.Vector3(1,1,1),
    0
  );
}
