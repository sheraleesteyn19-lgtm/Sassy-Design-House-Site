<script>
const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);

const createScene = () => {
  const scene = new BABYLON.Scene(engine);

  // 🌌 Camera
  const camera = new BABYLON.ArcRotateCamera(
    "camera",
    Math.PI / 2,
    Math.PI / 3,
    20,
    new BABYLON.Vector3(0, 5, 0),
    scene
  );
  camera.attachControl(canvas, true);

  // 💡 Lights
  const light = new BABYLON.HemisphericLight(
    "light",
    new BABYLON.Vector3(0, 1, 0),
    scene
  );

  const neon = new BABYLON.PointLight(
    "neon",
    new BABYLON.Vector3(0, 10, 0),
    scene
  );
  neon.diffuse = new BABYLON.Color3(1, 0, 1);

  // 🌫️ Fade overlay (portal effect)
  const ui = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");

  const fade = new BABYLON.GUI.Rectangle();
  fade.width = 1;
  fade.height = 1;
  fade.background = "black";
  fade.alpha = 0;
  ui.addControl(fade);

  // 🌀 Staircase config
  const steps = 6;
  const radius = 6;
  const heightStep = 1.5;
  const angleStep = Math.PI / 6;

  const labels = ["Home", "About", "Services", "Portfolio", "Contact", "Studio"];

  const panels = [];
  const rooms = [];

  // 🏠 Create rooms (hidden initially)
  labels.forEach((name, i) => {
    const room = BABYLON.MeshBuilder.CreateBox(
      "room" + i,
      { size: 10 },
      scene
    );
    room.position = new BABYLON.Vector3(0, 5, 20);
    room.isVisible = false;

    const mat = new BABYLON.StandardMaterial("roomMat" + i, scene);
    mat.diffuseColor = new BABYLON.Color3(0.05, 0.05, 0.1);
    mat.emissiveColor = new BABYLON.Color3(0.2, 0, 0.3);

    room.material = mat;
    rooms.push(room);
  });

  // 🌀 Create spiral panels
  for (let i = 0; i < steps; i++) {
    const angle = i * angleStep;

    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = i * heightStep;

    const panel = BABYLON.MeshBuilder.CreatePlane(
      "panel" + i,
      { width: 3, height: 1.5 },
      scene
    );

    panel.position = new BABYLON.Vector3(x, y, z);
    panel.lookAt(new BABYLON.Vector3(0, y, 0));

    // 🎨 Material
    const mat = new BABYLON.StandardMaterial("mat" + i, scene);
    mat.diffuseColor = new BABYLON.Color3(0.05, 0.05, 0.1);
    mat.emissiveColor = new BABYLON.Color3(0, 0.6, 1);
    mat.alpha = 0.85;

    // 📝 Label texture
    const dt = new BABYLON.DynamicTexture("dt" + i, 512, scene);
    dt.drawText(labels[i], null, 300, "bold 80px serif", "white");

    mat.diffuseTexture = dt;
    panel.material = mat;

    // 🖱️ Interaction
    panel.actionManager = new BABYLON.ActionManager(scene);

    panel.actionManager.registerAction(
      new BABYLON.ExecuteCodeAction(
        BABYLON.ActionManager.OnPickTrigger,
        () => {
          enterRoom(i, panel);
        }
      )
    );

    panels.push(panel);
  }

  // 🚪 Enter room function
  function enterRoom(index, panel) {
    // highlight clicked
    panels.forEach(p => {
      p.material.emissiveColor = new BABYLON.Color3(0, 0.6, 1);
    });
    panel.material.emissiveColor = new BABYLON.Color3(1, 0, 0.8);

    // fade out
    BABYLON.Animation.CreateAndStartAnimation(
      "fadeOut",
      fade,
      "alpha",
      60,
      30,
      0,
      1
    );

    setTimeout(() => {
      // hide all rooms
      rooms.forEach(r => r.isVisible = false);

      // show selected room
      rooms[index].isVisible = true;

      // move camera inside
      camera.setTarget(rooms[index].position);
      camera.radius = 8;

      // fade back in
      BABYLON.Animation.CreateAndStartAnimation(
        "fadeIn",
        fade,
        "alpha",
        60,
        30,
        1,
        0
      );
    }, 500);
  }

  return scene;
};

const scene = createScene();

engine.runRenderLoop(() => {
  scene.render();
});

window.addEventListener("resize", () => {
  engine.resize();
});
</script>
