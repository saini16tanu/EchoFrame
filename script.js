
const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let score = 0;

const scoreEl = document.getElementById("score");


let gameRunning = true;


const car = {

  x: canvas.width / 2,
  y: canvas.height / 2,

  width: 26,
  height: 40,

  angle: 0,

  speed: 5,

  velocityX: 0,
  velocityY: 0

};


const keys = {};

window.addEventListener("keydown", e => {

  keys[e.key] = true;

});

window.addEventListener("keyup", e => {

  keys[e.key] = false;

});


let walls = [];


function createWall(){

  const size = 80;

  walls.push({

    x: Math.random() * canvas.width,
    y: -100,

    width: size,
    height: size

  });

}


let particles = [];


function createParticle(){

  particles.push({

    x: car.x,
    y: car.y,

    radius: Math.random() * 4,

    life: 40

  });

}


function updateCar(){


  if(keys["ArrowLeft"]){

    car.angle -= 0.07;

  }

  if(keys["ArrowRight"]){

    car.angle += 0.07;

  }


  car.velocityX = Math.cos(car.angle) * car.speed;

  car.velocityY = Math.sin(car.angle) * car.speed;

  car.x += car.velocityX;
  car.y += car.velocityY;


  if(car.x < 0) car.x = canvas.width;
  if(car.x > canvas.width) car.x = 0;

  if(car.y < 0) car.y = canvas.height;
  if(car.y > canvas.height) car.y = 0;

}


function drawCar(){

  ctx.save();

  ctx.translate(car.x, car.y);

  ctx.rotate(car.angle);


  ctx.shadowColor = "#7c5cff";
  ctx.shadowBlur = 20;

  ctx.fillStyle = "#7c5cff";

  ctx.fillRect(
    -car.width / 2,
    -car.height / 2,
    car.width,
    car.height
  );

  ctx.restore();

}


function drawWalls(){

  walls.forEach(wall => {

    wall.y += 5 + score * 0.02;

    ctx.fillStyle = "#ff3b3b";

    ctx.shadowColor = "#ff3b3b";
    ctx.shadowBlur = 15;

    ctx.fillRect(
      wall.x,
      wall.y,
      wall.width,
      wall.height
    );


    if(

      car.x > wall.x &&
      car.x < wall.x + wall.width &&

      car.y > wall.y &&
      car.y < wall.y + wall.height

    ){

      gameOver();

    }

  });

}


function drawParticles(){

  particles.forEach((particle, index) => {

    particle.life--;

    particle.radius *= 0.98;

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = "rgba(124,92,255,0.5)";

    ctx.fill();

    if(particle.life <= 0){

      particles.splice(index, 1);

    }

  });

}


function gameOver(){

  gameRunning = false;

  document
    .getElementById("gameOver")
    .classList.remove("hidden");

}


document
  .getElementById("restartBtn")
  .addEventListener("click", () => {

    location.reload();

  });


function animate(){

  if(!gameRunning) return;

  requestAnimationFrame(animate);


  ctx.fillStyle = "rgba(5,8,22,0.25)";

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  updateCar();

  drawCar();

  drawWalls();

  createParticle();

  drawParticles();


  if(Math.random() < 0.02){

    createWall();

  }


  score++;

  scoreEl.innerText = score;

}

animate();


window.addEventListener("resize", () => {

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

});