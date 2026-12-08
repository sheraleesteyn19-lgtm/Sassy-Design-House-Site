const crystalPath = [];

function createCrystalStep(x, z, color){

  const step = BABYLON.MeshBuilder.CreateCylinder("step", {
    diameter: 2,
    height: 0.5,
    tessellation: 6
  }, scene);

  step.position = new BABYLON.Vector3(x, 1, z);

  const mat = new BABYLON.StandardMaterial("mat", scene);

  mat.emissiveColor = color;
  mat.alpha = 0.8;

  step.material = mat;

  crystalPath.push(step);

  return step;
}
