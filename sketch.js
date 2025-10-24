let flowers = [];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(140, 175, 190);
  
  for (let i = 0; i < flowers.length; i++) {
    let f = flowers[i];
    f.y += 1; 
    f.angle+=0.03;
    if (f.y>600){
      f.y=600;
      f.angle=0;
    }
    flower(f.x,f.y,f.angle);
  }
  }

function mousePressed() {
  // Add a new flower at mouse position
  flowers.push({ x: mouseX, y: mouseY,angle:0 });
}

function flower(x, y,angle) {
  push();
    if (y > height - 150) {
    fill(255, 30, 50, 240); // Red if near bottom
  } else {
    fill(250, 210, 250, 240); // Default color
  }
  translate(x, y);
  rotate(angle);
  noStroke();
  for (let r1 = 0; r1 < 5; r1++) {
    ellipse(0, 15, 15, 27);
    rotate(TWO_PI / 5);
  }
  pop();
}






