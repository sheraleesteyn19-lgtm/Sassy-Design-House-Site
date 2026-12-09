const moonLight = new BABYLON.PointLight(
  "moon",
  new BABYLON.Vector3(0,20,0),
  scene
);

scene.registerBeforeRender(()=>{

  const t = performance.now()*0.0003;

  moonLight.diffuse = new BABYLON.Color3(
    1,
    0.3 + Math.sin(t)*0.2,
    0.1
  );
});
