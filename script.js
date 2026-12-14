const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;















































function handleCellClick(event) {
  const index = event.target.dataset.index;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});