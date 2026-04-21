let canvas;

function setup() {
    canvas = createCanvas(800, 600);
    canvas.parent('canvas-container');
}

function draw() {
    background(135, 206, 235); // sky blue background

    // Ground
    fill(34, 139, 34);
    rect(0, 500, 800, 100);

    // Left person (female)
    drawPerson(200, 300, color(255, 182, 193), frameCount * 0.1);

    // Right person (male)
    drawPerson(400, 300, color(173, 216, 230), frameCount * 0.1 + PI);

    // Add some text
    fill(0);
    textSize(20);
    text("Zoobi Zoobi Dance!", 350, 50);
}

function drawPerson(x, y, skinColor, phase) {
    // Head
    fill(skinColor);
    ellipse(x, y - 50, 40, 40);

    // Eyes
    fill(0);
    ellipse(x - 8, y - 55, 5, 5);
    ellipse(x + 8, y - 55, 5, 5);

    // Mouth
    noFill();
    arc(x, y - 45, 10, 10, 0, PI);

    // Body (shirt)
    fill(255, 0, 0); // red shirt
    rect(x - 15, y - 30, 30, 40);

    // Arms
    stroke(0);
    strokeWeight(5);
    line(x - 15, y - 20, x - 35 + sin(phase) * 10, y - 10 + cos(phase) * 10);
    line(x + 15, y - 20, x + 35 + sin(phase + PI) * 10, y - 10 + cos(phase + PI) * 10);

    // Legs
    line(x - 10, y + 10, x - 20 + sin(phase) * 5, y + 40);
    line(x + 10, y + 10, x + 20 + sin(phase + PI) * 5, y + 40);

    // Shoes
    fill(0);
    ellipse(x - 20 + sin(phase) * 5, y + 45, 15, 10);
    ellipse(x + 20 + sin(phase + PI) * 5, y + 45, 15, 10);

    noStroke();
}