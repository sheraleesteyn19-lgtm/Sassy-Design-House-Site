setTimeout(() => {
  rooms.forEach(r => r.isVisible = false);
  rooms[index].isVisible = true;

  camera.setTarget(rooms[index].position);
  camera.radius = 8;

  showOverlay(index);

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
