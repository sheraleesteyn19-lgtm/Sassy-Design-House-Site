function chaseCards(target){
  cards.forEach(card=>{
    const dir = target.subtract(card.position).normalize();

    scene.registerBeforeRender(()=>{
      card.position.addInPlace(dir.scale(0.02));
    });
  });
}
