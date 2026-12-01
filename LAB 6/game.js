// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = []; // Stores "Win", "Lose", or "Draw" for each round

// Function to validate player name and start the game
function startGame() {
  let name = document.getElementById("playerName").value.trim();

  // Check if name input is empty
  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  // Allow game to start and display welcome message & start timestamp
  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Function to randomly select Rock, Paper, or Scissors for the computer
function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Function to execute a single round of the game
function playRound(playerChoice) {
  // Ensure Start Game has been clicked first
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  let computerChoice = getComputerChoice();
  roundCount++;

  // Update player and computer images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome = "";
  let resultElement = document.getElementById("result");

  // Determine winner using if...else rules
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    resultElement.innerHTML = "Round " + roundCount + ": It's a Draw!";
    resultElement.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    resultElement.innerHTML = "Round " + roundCount + ": You Win!";
    resultElement.style.color = "green";
  } else {
    outcome = "Lose";
    losses++;
    resultElement.innerHTML = "Round " + roundCount + ": You Lose!";
    resultElement.style.color = "red";
  }

  // Update scoreboard display
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store outcome in array and append new row to history table
  results.push(outcome);
  document.getElementById("historyBody").innerHTML +=
    "<tr>" +
      "<td>" + roundCount + "</td>" +
      "<td>" + playerChoice + "</td>" +
      "<td>" + computerChoice + "</td>" +
      "<td>" + outcome + "</td>" +
    "</tr>";
}

// Function to calculate total rounds and win percentage using a for loop
function showSummary() {
  if (results.length === 0) {
    alert("No rounds played yet.");
    return;
  }

  let totalWins = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      totalWins++;
    }
  }

  let winPercentage = Math.round((totalWins / results.length) * 100);
  document.getElementById("summaryText").innerHTML =
    "You played " + results.length + " rounds and won " + winPercentage + "%.";
}

// Function to reset all scores, history table, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("summaryText").innerHTML = "";
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";
}
