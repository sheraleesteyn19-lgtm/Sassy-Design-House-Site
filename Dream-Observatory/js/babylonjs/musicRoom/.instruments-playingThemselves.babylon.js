function animateInstrument(mesh){
  scene.registerBeforeRender(()=>{
    mesh.rotation.y += 0.01;
    mesh.position.y += Math.sin(performance.now()*0.002)*0.01;
  });
}

// example instruments
const drum = BABYLON.MeshBuilder.CreateCylinder("drum",{height:1,diameter:1},scene);
drum.position = new BABYLON.Vector3(-3,1,130);

animateInstrument(drum);
animateInstrument(sax);
