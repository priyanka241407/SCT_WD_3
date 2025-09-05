window.onload = () => {
  const board = document.getElementById("board");
  const statusText = document.getElementById("status");
  const gameContainer = document.getElementById("gameContainer");
  const setupModal = document.getElementById("setupModal");
  const modeOptions = document.getElementById("modeOptions");
  const symbolOptions = document.getElementById("symbolOptions");

  let currentPlayer = "X";
  let humanPlayer = "X";
  let computerPlayer = "O";
  let mode = "pvp"; // "pvp" or "pvc"
  let gameActive = true;
  let gameState = ["", "", "", "", "", "", "", "", ""];

  const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  window.selectMode = function(selectedMode) {
    mode = selectedMode;
    modeOptions.style.display = "none";
    symbolOptions.style.display = "block";
  }

  window.selectSymbol = function(symbol) {
    humanPlayer = symbol;
    computerPlayer = (symbol === "X") ? "O" : "X";
    setupModal.style.display = "none";
    gameContainer.style.display = "block";
    createBoard();
  }

  function createBoard() {
    board.innerHTML = "";
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;

    for (let i=0; i<9; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      cell.addEventListener("click", handleCellClick);
      board.appendChild(cell);

      // Add intro animation to first two boxes
      if (i === 0) cell.classList.add("start-anim-1");
      if (i === 1) cell.classList.add("start-anim-2");
    }
  }

  function handleCellClick(e) {
    const cell = e.target;
    const index = cell.dataset.index;
    if (gameState[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);

    if (mode === "pvc" && gameActive && currentPlayer === computerPlayer) {
      setTimeout(computerMove, 500);
    }
  }

  function makeMove(index, player) {
    gameState[index] = player;
    const cell = document.querySelectorAll(".cell")[index];
    cell.textContent = player;
    cell.classList.add("filled");

    if (checkWinner(player)) {
      statusText.textContent = `🎉 Player ${player} Wins!`;
      gameActive = false;
      return;
    }

    if (!gameState.includes("")) {
      statusText.textContent = "😃 It's a Draw!";
      gameActive = false;
      return;
    }

    currentPlayer = (player === "X") ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }

  function computerMove() {
    let available = gameState.map((val, idx) => val === "" ? idx : null).filter(v => v !== null);
    let move = available[Math.floor(Math.random() * available.length)];
    makeMove(move, computerPlayer);
  }

  function checkWinner(player) {
    return winningConditions.some(condition => {
      const [a,b,c] = condition;
      return gameState[a] === player && gameState[b] === player && gameState[c] === player;
    });
  }

  window.restartGame = function() {
    setupModal.style.display = "flex";
    gameContainer.style.display = "none";
    modeOptions.style.display = "block";
    symbolOptions.style.display = "none";
  }
}
