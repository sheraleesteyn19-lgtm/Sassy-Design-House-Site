function updateKeyCrystal(){

  keyCrystal.scaling.y =
    1 + keyProgress * 0.2;

  keyCrystal.material.emissiveIntensity =
    1 + keyProgress;
}
