// =========================================================================
// Project Title: Pickleball Scoreboard
// Members: [Wenly C. [Penaredondo]]
// Date: December 17, 2026
// Purpose: To keep track of points and determine the winner for two pickleball teams.
// How to use: Click "+ POINT" under a team to add a point. First to 11 points (winning by 2) wins. Click "RESET" to clear scores.
// AI-use statement: Gemini guided me from the start in reviewing the rubric, structuring the scoreboard code, and adding the winner logic. I customized the project details, tested all features in OpenProcessing, and reviewed the code to make sure I understand how every part works
// =========================================================================

// GLOBAL VARIABLES AND ARRAYS
let teamNames = ["TEAM A", "TEAM B"];
let scores = [0, 0];
let winnerMessage = "";
let gameOver = false;

let teamColors = [
  [0, 180, 120],
  [40, 130, 220]
];

let cardX = [70, 330];
let buttonX = [110, 370];

// SETUP: Runs once at the beginning
function setup() {
  createCanvas(600, 420);
  textAlign(CENTER, CENTER);
}

// DRAW: Runs continuously to update the screen
function draw() {
  background(25, 35, 50);

  // TITLE
  fill(255);
  textSize(28);
  text("PICKLEBALL SCOREBOARD", 300, 45);

  // WINNER BANNER (Shows when game is over)
  if (gameOver) {
    fill(255, 215, 0); // Gold color
    textSize(20);
    text(winnerMessage, 300, 80);
  }

  // LOOP: Draw both team cards
  for (let i = 0; i < 2; i++) {
    drawTeamCard(
      teamNames[i],
      scores[i],
      cardX[i],
      teamColors[i],
      buttonX[i]
    );
  }

  // RESET BUTTON
  fill(220, 60, 60);
  rect(230, 325, 140, 40, 8);

  fill(255);
  textSize(18);
  text("RESET", 300, 345);

  // ON-SCREEN INSTRUCTIONS
  textSize(12);
  fill(200);
  text("Click + POINT to score (Win at 11, by 2) | Click RESET to clear", 300, 395);
}

// CUSTOM FUNCTION 1: Draws an individual team's card and button
function drawTeamCard(name, score, x, color, bx) {
  // Card Background
  fill(color[0], color[1], color[2]);
  rect(x, 105, 200, 190, 15);

  // Team Name
  fill(255);
  textSize(25);
  text(name, x + 100, 140);

  // Current Score
  textSize(60);
  text(score, x + 100, 200);

  // Score Button (dims slightly if game is over)
  if (gameOver) {
    fill(180);
  } else {
    fill(255);
  }
  rect(bx, 245, 120, 40, 8);

  // Button Text
  fill(0);
  textSize(18);
  text("+ POINT", bx + 60, 265);
}

// CUSTOM FUNCTION 2: Checks if mouse coordinates are inside a rectangle (returns true/false)
function isInsideButton(mx, my, x, y, w, h) {
  return mx >= x && mx <= x + w && my >= y && my <= y + h;
}

// CUSTOM FUNCTION 3: Evaluates scores using if / else if / else to check for a winner
function checkWinner() {
  if (scores[0] >= 11 && (scores[0] - scores[1]) >= 2) {
    winnerMessage = teamNames[0] + " WINS THE MATCH!";
    gameOver = true;
  } else if (scores[1] >= 11 && (scores[1] - scores[0]) >= 2) {
    winnerMessage = teamNames[1] + " WINS THE MATCH!";
    gameOver = true;
  } else {
    winnerMessage = "";
    gameOver = false;
  }
}

// MOUSE INTERACTION: Handles all clicks
function mousePressed() {
  // Check RESET button first (works anytime)
  if (isInsideButton(mouseX, mouseY, 230, 325, 140, 40)) {
    scores[0] = 0;
    scores[1] = 0;
    winnerMessage = "";
    gameOver = false;
    return;
  }

  // Only allow scoring if the game is not over yet
  if (!gameOver) {
    for (let i = 0; i < 2; i++) {
      if (isInsideButton(mouseX, mouseY, buttonX[i], 245, 120, 40)) {
        scores[i]++;
        checkWinner(); // Check if this point won the game
        return;
      }
    }
  }
}