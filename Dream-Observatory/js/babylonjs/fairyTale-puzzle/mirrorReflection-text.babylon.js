const mirrorHint = BABYLON.MeshBuilder.CreatePlane(
  "hint",
  { width:4, height:2 },
  scene
);

mirrorHint.position = new BABYLON.Vector3(0,4,150);

const hintTex = new BABYLON.DynamicTexture(
  "hintTex",
  1024,
  scene
);

hintTex.drawText(
  "Listen to the light...",
  null,
  500,
  "bold 80px serif",
  "white",
  "transparent"
);
