function createFrame(size, pos) {
  const frame = BABYLON.MeshBuilder.CreateBox("frame", size, scene);
  frame.position = pos;

  const mat = new BABYLON.StandardMaterial("oak", scene);
  mat.diffuseColor = new BABYLON.Color3(0.4, 0.15, 0.05);
  mat.specularColor = new BABYLON.Color3(0.2,0.1,0.05);

  frame.material = mat;
  return frame;
}

// vertical pillars
createFrame({height:10, width:0.3, depth:0.3}, new BABYLON.Vector3(-5.5,6,20));
createFrame({height:10, width:0.3, depth:0.3}, new BABYLON.Vector3(5.5,6,20));
