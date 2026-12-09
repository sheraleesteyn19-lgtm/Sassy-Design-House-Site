function hangingPearl(x,z,color,note){
  const p = BABYLON.MeshBuilder.CreateSphere("pearl", {
    diameter: 0.25
  }, scene);

  p.position = new BABYLON.Vector3(x, Math.random()*8+2, z);

  const mat = new BABYLON.StandardMaterial("mat", scene);
  mat.diffuseColor = color;
  p.material = mat;

  // 🎵 sound
  const sound = new BABYLON.Sound(
    "note",
    "https://assets.babylonjs.com/sounds/CelloC2.wav",
    scene
  );

  p.actionManager = new BABYLON.ActionManager(scene);

  p.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      () => sound.play()
    )
  );
}

// scatter pearls
for(let i=0;i<20;i++){
  hangingPearl(
    (Math.random()-0.5)*10,
    70 + (Math.random()-0.5)*10,
    new BABYLON.Color3(Math.random(),Math.random(),Math.random())
  );
}
