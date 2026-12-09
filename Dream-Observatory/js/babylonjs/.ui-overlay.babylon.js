const overlay = document.getElementById("uiOverlay");
const title = document.getElementById("roomTitle");
const content = document.getElementById("roomContent");

function showOverlay(index) {
  const labels = ["Home","About","Services","Portfolio","Contact","Studio"];

  title.innerText = labels[index];
  content.innerText = "Welcome to the " + labels[index] + " room.";

  overlay.classList.add("active");
}

function exitRoom() {
  overlay.classList.remove("active");

  camera.setTarget(new BABYLON.Vector3(0,5,0));
  camera.radius = 20;
}
