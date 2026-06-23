const symbols = ["🦘", "🪃", "🌟", "🐨", "🦜"];
const spinCost = 10;
const winAmount = 50;

const reelElements = [
  document.getElementById("reel-1"),
  document.getElementById("reel-2"),
  document.getElementById("reel-3"),
];
const balanceElement = document.getElementById("balance");
const messageElement = document.getElementById("message");
const spinButton = document.getElementById("spin-button");

let balance = 100;

function updateBalance() {
  balanceElement.textContent = `Balance: $${balance}`;
  spinButton.disabled = balance < spinCost;
}

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function spin() {
  if (balance < spinCost) {
    messageElement.textContent = "Top up required before the next spin.";
    updateBalance();
    return;
  }

  balance -= spinCost;

  const result = reelElements.map((reel) => {
    const symbol = randomSymbol();
    reel.textContent = symbol;
    return symbol;
  });

  if (result.every((symbol) => symbol === result[0])) {
    balance += winAmount;
    messageElement.textContent = `Jackpot! You won $${winAmount}.`;
  } else {
    messageElement.textContent = "No win this time — give it another spin.";
  }

  updateBalance();
}

spinButton.addEventListener("click", spin);
updateBalance();
