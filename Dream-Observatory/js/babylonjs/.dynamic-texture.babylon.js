const dynamicTexture = new BABYLON.DynamicTexture("dt", 512, scene);
dynamicTexture.drawText("Home", null, 300, "bold 80px serif", "white");

mat.diffuseTexture = dynamicTexture;
