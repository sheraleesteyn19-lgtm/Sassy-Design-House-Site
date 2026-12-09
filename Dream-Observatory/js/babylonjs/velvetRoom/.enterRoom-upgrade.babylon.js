function enterRoom(allRooms){
  Object.values(Rooms).forEach(r=>{
    r.meshes.forEach(m=> m.isVisible = false);
  });

  const room = Rooms[allRooms];

  room.meshes.forEach(m=> m.isVisible = true);

  camera.setTarget(room.position);
}
