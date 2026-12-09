const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq){
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.value = freq;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.7);
}

function hangingPearl(x,z,color,freq){
  const p = BABYLON.MeshBuilder.CreateSphere("pearl", { diameter: 0.25 }, scene);

  const baseY = Math.random()*6+3;
  p.position = new BABYLON.Vector3(x, baseY, z);

  const mat = new BABYLON.StandardMaterial("mat", scene);
  mat.diffuseColor = color;
  mat.specularColor = new BABYLON.Color3(1,1,1);
  p.material = mat;

  // swing
  scene.registerBeforeRender(() => {
    const t = performance.now() * 0.002;
    p.position.x = x + Math.sin(t + x) * 0.3;
  });

  // play note
  p.actionManager = new BABYLON.ActionManager(scene);
  p.actionManager.registerAction(
    new BABYLON.ExecuteCodeAction(
      BABYLON.ActionManager.OnPickTrigger,
      () => playTone(freq)
    )
  );
}

// musical scale
const notes = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9];

for(let i=0;i<20;i++){
  hangingPearl(
    (Math.random()-0.5)*10,
    70 + (Math.random()-0.5)*10,
    new BABYLON.Color3(Math.random(),Math.random(),Math.random()),
    notes[i % notes.length]
  );
}
