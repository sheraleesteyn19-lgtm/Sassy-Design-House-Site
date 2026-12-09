console.log("Sassy Software Design House Loaded");

// SIMPLE PARTICLE EFFECT

const createParticle = () => {

  const particle = document.createElement('div');

  particle.style.position = 'fixed';
  particle.style.width = '4px';
  particle.style.height = '4px';
  particle.style.background = 'white';
  particle.style.borderRadius = '50%';
  particle.style.left = Math.random()*100+'vw';
  particle.style.top = '100vh';
  particle.style.opacity = Math.random();
  particle.style.pointerEvents = 'none';

  document.body.appendChild(particle);

  let position = 100;

  const interval = setInterval(()=>{

    position -= 1;

    particle.style.top = position+'vh';

    if(position < -10){
      clearInterval(interval);
      particle.remove();
    }

  },30);

}

setInterval(createParticle,200);
