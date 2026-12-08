const trails = [];

function createCupTrail(light){
  const trail = BABYLON.MeshBuilder.CreateLines("trail", {
    points: [light.position.clone(), light.position.clone()]
  }, scene);

  trails.push({light, trail});
}

scene.registerBeforeRender(()=>{
  trails.forEach(t=>{
    t.trail = BABYLON.MeshBuilder.CreateLines("trail", {
      points: [t.light.position.clone(), t.light.position.clone().add(new BABYLON.Vector3(0,-0.5,0))]
    }, scene);
  });
});
