const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('#status');
const restartBtn = document.querySelector('#restartBtn');
const gameModeSelect = document.querySelector('#gameMode');

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
gameModeSelect.addEventListener('change', restartGame);

function handleCellClick() {
    const index = this.getAttribute('data-index');

    // Block clicks if square is taken, game is over, or it's bot's turn
    if (board[index] !== "" || !isGameActive) return;

    makeMove(index, currentPlayer);

    // If game continues and mode is "vs Bot", trigger bot turn
    if (isGameActive && gameModeSelect.value === "bot" && currentPlayer === "O") {
        setTimeout(makeBotMove, 400); // 400ms delay to make it feel natural
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    checkResult();
}

function makeBotMove() {
    if (!isGameActive) return;

    // Find all empty indexes
    const emptyIndexes = [];
    board.forEach((val, index) => {
        if (val === "") emptyIndexes.push(index);
    });

    if (emptyIndexes.length > 0) {
        // Pick a random available cell
        const randomIndex = Math.floor(Math.random() * emptyIndexes.length);
        const botChoice = emptyIndexes[randomIndex];
        
        makeMove(botChoice, "O");
    }
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winConditions.length; i++) {
        const [a, b, c] = winConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        isGameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw! 🤝";
        isGameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    
    if (gameModeSelect.value === "bot" && currentPlayer === "O") {
        statusText.textContent = "Bot is thinking...";
    } else {
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    statusText.textContent = "Player X's Turn";
    cells.forEach(cell => cell.textContent = "");
}