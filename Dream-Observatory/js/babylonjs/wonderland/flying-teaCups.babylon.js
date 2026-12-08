function teacupLight(){
  const light = new BABYLON.PointLight("tea",
    new BABYLON.Vector3(
      (Math.random()-0.5)*10,
      Math.random()*6+4,
      100
    ), scene
  );

  light.diffuse = new BABYLON.Color3(
    Math.random(),
    Math.random(),
    Math.random()
  );

  scene.registerBeforeRender(()=>{
    light.position.x += Math.sin(performance.now()*0.001)*0.02;
  });
}

for(let i=0;i<10;i++){
  teacupLight();
}
