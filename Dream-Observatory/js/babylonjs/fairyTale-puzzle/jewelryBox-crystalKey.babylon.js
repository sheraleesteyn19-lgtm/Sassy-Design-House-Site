let keyProgress = 0;

function solveStep(step){

  keyProgress++;

  step.material.emissiveColor =
    new BABYLON.Color3(1,1,1);

  updateKeyCrystal();
}
