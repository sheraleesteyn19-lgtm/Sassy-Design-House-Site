scroll.actionManager = new BABYLON.ActionManager(scene);

scroll.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    () => {
      tearScroll();
    }
  )
);
