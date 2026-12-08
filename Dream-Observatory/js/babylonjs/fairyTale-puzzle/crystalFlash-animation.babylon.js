async function flashCrystal(step, amount){

  for(let i=0;i<amount;i++){

    step.material.emissiveIntensity = 5;

    await BABYLON.Tools.DelayAsync(300);

    step.material.emissiveIntensity = 1;

    await BABYLON.Tools.DelayAsync(300);
  }
}
