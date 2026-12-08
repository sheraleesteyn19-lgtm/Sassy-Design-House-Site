const cards = [];

for(let i=0;i<4;i++){
  const c = BABYLON.MeshBuilder.CreatePlane("card", { size:2 }, scene);

  const dt = new BABYLON.DynamicTexture("dt",512,scene);
  dt.drawText("Q", null, 300, "bold 200px serif", "red");

  const mat = new BABYLON.StandardMaterial("cMat", scene);
  mat.diffuseTexture = dt;

  c.material = mat;
  cards.push(c);
}

scene.registerBeforeRender(()=>{
  const t = performance.now()*0.001;

  cards.forEach((c,i)=>{
    const angle = t + i*(Math.PI/2);
    c.position.x = Math.cos(angle)*3;
    c.position.z = 115 + Math.sin(angle)*3;
  });
});
