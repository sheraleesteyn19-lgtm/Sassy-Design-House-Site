const canvas = document.getElementById('renderCanvas');

const engine = new BABYLON.Engine(canvas,true);

const createScene = () => {

  const scene = new BABYLON.Scene(engine);

  const camera = new BABYLON.ArcRotateCamera(
    'camera',
    Math.PI/2,
    Math.PI/3,
    20,
    BABYLON.Vector3.Zero(),
    scene
  );

  camera.attachControl(canvas,true);

  const light = new BABYLON.HemisphericLight(
    'light',
    new BABYLON.Vector3(0,1,0),
    scene
  );

  const floor = BABYLON.MeshBuilder.CreateGround(
    'floor',
    {
      width:50,
      height:50
    },
    scene
  );

  const floorMat = new BABYLON.StandardMaterial(
    'floorMat',
    scene
  );

  floorMat.diffuseColor =
  new BABYLON.Color3(0.05,0.05,0.05);

  floor.material = floorMat;

  return scene;

}

const scene = createScene();

engine.runRenderLoop(()=>{
  scene.render();
});
