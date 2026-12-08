const vial = BABYLON.MeshBuilder.CreateSphere("vial", {
  diameter:0.5
}, scene);

vial.position = new BABYLON.Vector3(2,2,115);

vial.actionManager = new BABYLON.ActionManager(scene);

vial.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    ()=>{
      // reveal hidden text logic
      console.log("Drink Me activated");
    }
  )
);
