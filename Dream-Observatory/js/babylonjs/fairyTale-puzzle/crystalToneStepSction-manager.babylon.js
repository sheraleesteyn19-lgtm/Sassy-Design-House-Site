crystalPath.forEach((step,index)=>{

  step.actionManager = new BABYLON.ActionManager(scene);

  step.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      ()=>{

        crystalSounds[index].play();
      }
    )
  );
});
