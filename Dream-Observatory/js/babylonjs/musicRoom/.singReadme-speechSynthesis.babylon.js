function singReadMe(){

  const speech = new SpeechSynthesisUtterance(
    "Reeeeeead Meeeeee..."
  );

  speech.pitch = 1.8;
  speech.rate = 0.7;

  speechSynthesis.speak(speech);
}

stand.actionManager.registerAction(
  new BABYLON.ExecuteCodeAction(
    BABYLON.ActionManager.OnPickTrigger,
    singReadMe
  )
);
