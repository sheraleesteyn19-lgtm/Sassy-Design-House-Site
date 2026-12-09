const mapCanvas = document.getElementById("mapCanvas");
const ctx = mapCanvas.getContext("2d");

mapCanvas.width = 180;
mapCanvas.height = 180;

function drawMiniMap(){
  ctx.clearRect(0,0,180,180);

  // player dot
  const px = 90 + camera.target.x * 2;
  const py = 90 + camera.target.z * 2;

  ctx.fillStyle = "cyan";
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI*2);
  ctx.fill();

  // center room marker
  ctx.fillStyle = "magenta";
  ctx.fillRect(80,80,10,10);
}

scene.registerBeforeRender(drawMiniMap);
