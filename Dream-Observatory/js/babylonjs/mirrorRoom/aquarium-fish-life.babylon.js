function createFish(color){
  const fish = BABYLON.MeshBuilder.CreateSphere("fish", { diameter: 0.4 }, scene);

  fish.position = new BABYLON.Vector3(
    7 + (Math.random()-0.5)*2,
    Math.random()*6 + 1,
    70 + (Math.random()-0.5)*0.5
  );

  const mat = new BABYLON.StandardMaterial("fishMat", scene);
  mat.diffuseColor = color;
  fish.material = mat;

  const speed = Math.random()*0.01 + 0.005;
  const offset = Math.random()*100;

  scene.registerBeforeRender(() => {
    const t = performance.now() * speed + offset;

    fish.position.y += Math.sin(t) * 0.01;
    fish.position.x += Math.sin(t * 0.7) * 0.01;
  });
}

// create variety
for(let i=0;i<10;i++){
  createFish(new BABYLON.Color3(Math.random(),Math.random(),Math.random()));
}
