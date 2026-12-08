let playerCount = 0;
let requiredCount = 3;

step.actionManager = new BABYLON.ActionManager(scene);

step.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    ()=>{

      playerCount++;

      if(playerCount === requiredCount){
        solveStep(step);
      }

      if(playerCount > requiredCount){
        failPuzzle();
      }
    }
  )
);
