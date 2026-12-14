const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;













































const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return pattern;
    }
  }
  return null;
}

function handleCellClick(event) {
  const index = event.target.dataset.index;
  if (board[index] !== "" || gameOver) return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;

  const winPattern = checkWinner();
  if (winPattern) {
    statusText.textContent = "Player " + currentPlayer + " wins!";
    gameOver = true;
        winPattern.forEach(function (i) {
      cells[i].classList.add("win");
    });
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("win");
  });
}

restartBtn.addEventListener("click", restartGame);