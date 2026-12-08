function failPuzzle(){

  const anim = new BABYLON.Animation(
    "fall",
    "position.y",
    60,
    BABYLON.Animation.ANIMATIONTYPE_FLOAT,
    BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
  );

  anim.setKeys([
    { frame:0, value:1 },
    { frame:30, value:-10 }
  ]);

  step.animations.push(anim);

  scene.beginAnimation(step,0,30,false);
}
