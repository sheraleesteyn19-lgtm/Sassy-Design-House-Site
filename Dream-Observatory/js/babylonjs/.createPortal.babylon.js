function createPortal(name, position, targetRoom){
  const portal = BABYLON.MeshBuilder.CreateTorus(name, {
    diameter: 2,
    thickness: 0.2
  }, scene);

  portal.position = position;

  const mat = new BABYLON.StandardMaterial("pMat", scene);
  mat.emissiveColor = new BABYLON.Color3(0,1,1);
  portal.material = mat;

  // animation
  scene.registerBeforeRender(()=>{
    portal.rotation.y += 0.01;
  });

  // interaction
  portal.actionManager = new BABYLON.ActionManager(scene);

  portal.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      () => enterRoom(targetRoom)
    )
  );

  return portal;
}
