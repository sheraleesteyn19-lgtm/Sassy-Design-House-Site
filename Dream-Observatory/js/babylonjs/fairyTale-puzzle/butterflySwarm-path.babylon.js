function guideButterflies(target){

  butterflies.emitter = target.position;

  target.material.emissiveIntensity = 3;
}

guideButterflies(nextCrystal);
