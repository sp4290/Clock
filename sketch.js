let lastMinute = -1;

// setup() is called once at page-load
function setup() {
  createCanvas(800, 600); // make an HTML canvas element width x height pixels
  angleMode(RADIANS);
  strokeCap(ROUND);
}

// draw() is called 60 times per second
function draw() {
  const hr24 = hour();
  const min = minute();
  const sec = second();

  //  when it changes
  if (min !== lastMinute) {
    console.log(min);
    lastMinute = min;
  }

  background(245);

  const hr12 = hr24 % 12;

  const start = -HALF_PI;
  const hrAngle  = start + map(hr12 + min / 60, 0, 12, 0, TWO_PI);
  const minAngle = start + map(min + sec / 60, 0, 60, 0, TWO_PI);
  const secAngle = start + map(sec, 0, 60, 0, TWO_PI);

  push();
  translate(width / 2, height / 2);

  // SECOND 
  stroke(30);
  strokeWeight(10);
  arc(0, 0, 560, 560, start, secAngle);

  // MINUTE
  stroke(90);
  strokeWeight(18);
  arc(0, 0, 460, 460, start, minAngle);

  // HOUR
  stroke(160);
  strokeWeight(28);
  arc(0, 0, 360, 360, start, hrAngle);
  
  pop();
}

function drawDotOnCircle(radius, angle, r) {
  const x = cos(angle) * radius;
  const y = sin(angle) * radius;
  circle(x, y, r * 2);
}
