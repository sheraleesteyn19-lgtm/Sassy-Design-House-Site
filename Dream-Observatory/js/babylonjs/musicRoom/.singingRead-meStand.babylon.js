const stand = BABYLON.MeshBuilder.CreatePlane("stand", {
  width:2, height:2
}, scene);

stand.position = new BABYLON.Vector3(2,2,136);

const dt = new BABYLON.DynamicTexture("dt",512,scene);
dt.drawText("READ ME", null, 300, "bold 60px serif", "gold");

const mat = new BABYLON.StandardMaterial("mat", scene);
mat.diffuseTexture = dt;

stand.material = mat;

stand.actionManager = new BABYLON.ActionManager(scene);

stand.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    ()=>{
      console.log("Music script activated");
    }
  )
);
