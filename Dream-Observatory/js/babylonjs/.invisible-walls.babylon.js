function createBoundary(x,z,w,d){
  const wall = BABYLON.MeshBuilder.CreateBox("wall", {
    width:w,
    height:5,
    depth:d
  }, scene);

  wall.position = new BABYLON.Vector3(x,2.5,z);
  wall.isVisible = false;
  wall.checkCollisions = true;
}

// boundaries
createBoundary(0,108,16,1);
createBoundary(0,92,16,1);
createBoundary(-8,100,1,16);
createBoundary(8,100,1,16);
