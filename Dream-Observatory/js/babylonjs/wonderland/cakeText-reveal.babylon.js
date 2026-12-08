const cakeText = new BABYLON.DynamicTexture("cakeText", 512, scene);
cakeText.drawText("???", null, 300, "bold 60px serif", "white");

cake.material.diffuseTexture = cakeText;

function revealCake(){
  cakeText.clear();
  cakeText.drawText("READ ME", null, 300, "bold 60px serif", "gold");
}

// triggered after drink
