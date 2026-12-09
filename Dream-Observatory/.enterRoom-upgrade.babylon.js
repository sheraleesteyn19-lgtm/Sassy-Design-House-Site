function enterRoom(roomName){
  Object.values(Rooms).forEach(r=>{
    r.meshes.forEach(m=> m.isVisible = false);
  });

  const room = Rooms[roomName];

  room.meshes.forEach(m=> m.isVisible = true);

  camera.setTarget(room.position);
}