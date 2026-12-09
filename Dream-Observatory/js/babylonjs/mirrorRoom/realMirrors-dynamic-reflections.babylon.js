// create once
const mirrorRT = new BABYLON.MirrorTexture("mirrorRT", 1024, scene, true);
mirrorRT.mirrorPlane = new BABYLON.Plane(0, 0, -1, -75); // adjust to your wall
mirrorRT.renderList = null; // render whole scene

function createMirror(x, y, z, scale, color){
  const m = BABYLON.MeshBuilder.CreatePlane("mirror", {
    width: scale,
    height: scale * 1.2
  }, scene);

  m.position = new BABYLON.Vector3(x, y, z);

  const mat = new BABYLON.StandardMaterial("mirrorMat", scene);
  mat.reflectionTexture = mirrorRT;
  mat.reflectionTexture.level = 1;
  mat.specularColor = new BABYLON.Color3(1,1,1);
  mat.diffuseColor = new BABYLON.Color3(0.1,0.1,0.1);

  m.material = mat;

  // frame
  const frame = BABYLON.MeshBuilder.CreateBox("frame", {
    width: scale+0.2,
    height: scale*1.2+0.2,
    depth: 0.1
  }, scene);

  frame.position = new BABYLON.Vector3(x, y, z-0.05);

  const fMat = new BABYLON.StandardMaterial("fMat", scene);
  fMat.diffuseColor = color;
  frame.material = fMat;
}
