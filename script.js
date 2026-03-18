function play(userChoice) {
  const options = ["Rock", "Paper", "Scissors"];
  const computerChoice = options[Math.floor(Math.random() * 3)];

  let outcome = "";

  // Determine the game result
  if (userChoice === computerChoice) {
    outcome = "Tie 🤝";
  } else if (
    (userChoice === "Rock" && computerChoice === "Scissors") ||
    (userChoice === "Paper" && computerChoice === "Rock") ||
    (userChoice === "Scissors" && computerChoice === "Paper")
  ) {
    outcome = "You win! 🎉";
  } else {
    outcome = "You lose 😢";
  }

  // Update result text
  const resultEl = document.getElementById("result");
  resultEl.textContent = outcome;

  // Show the choices
  const choicesEl = document.getElementById("choices");
  choicesEl.textContent = "You: " + userChoice + " | Computer: " + computerChoice;

  // Trigger pop animation
  resultEl.style.animation = "none";  // reset animation
  void resultEl.offsetWidth;           // reflow to restart
  resultEl.style.animation = "pop 0.3s ease-out";
}