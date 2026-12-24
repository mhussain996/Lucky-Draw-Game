// Lucky Draw Game //

let randomNumber = Math.floor(Math.random() * 20);

let isGuessed = false;

for (let i = 0; i < 5; i++) {
  let userGuess = prompt("Guess a number between 0 and 19:");
  if (userGuess == randomNumber) {
    alert("Congratulations! You guessed the correct number ");
    isGuessed = true;
    break;
  }
}

if (!isGuessed) {
  alert("Better Luck Next Time! The correct number was " + randomNumber);
}
