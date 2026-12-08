const cake = BABYLON.MeshBuilder.CreateCylinder("cake", {
  diameter:2, height:2
}, scene);

cake.position = new BABYLON.Vector3(0,3,115);

scene.registerBeforeRender(()=>{
  cake.position.y = 3 + Math.sin(performance.now()*0.002)*0.5;
});
