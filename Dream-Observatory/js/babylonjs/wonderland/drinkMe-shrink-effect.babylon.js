function drinkEffect(camera){
  let targetRadius = 10;

  const anim = () => {
    camera.radius -= 0.1;

    if(camera.radius > targetRadius){
      requestAnimationFrame(anim);
    }
  };

  anim();
}

// attach to vial
vial.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    () => drinkEffect(camera)
  )
);
