const gazebo = BABYLON.MeshBuilder.CreateCylinder(
  "gazebo",
  {
    diameter:6,
    height:5,
    tessellation:8
  },
  scene
);

gazebo.position = new BABYLON.Vector3(0,3,25);
