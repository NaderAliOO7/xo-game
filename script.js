const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");
const scoreDrawEl = document.getElementById("scoreDraw");
const resetScoresBtn = document.getElementById("resetScores");

let scores = { X: 0, O: 0, draw: 0 };

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}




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
        scores[currentPlayer]++;
    updateScoreboard();
        winPattern.forEach(function (i) {
      cells[i].classList.add("win");
    });
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
        scores.draw++;
    updateScoreboard();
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

resetScoresBtn.addEventListener("click", function () {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  restartGame();
});