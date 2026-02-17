// Game state
const PLAYER_X = 'X';
const PLAYER_O = 'O';
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = PLAYER_X;
let gameActive = true;
let scores = {
    wins: 0,
    losses: 0,
    draws: 0
};

// Winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// DOM elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetButton = document.getElementById('resetButton');
const winsDisplay = document.getElementById('wins');
const lossesDisplay = document.getElementById('losses');
const drawsDisplay = document.getElementById('draws');

// Initialize game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetButton.addEventListener('click', resetGame);
    updateScoreDisplay();
}

// Handle cell click
function handleCellClick(event) {
    const cellIndex = parseInt(event.target.getAttribute('data-index'));
    
    if (board[cellIndex] !== '' || !gameActive || currentPlayer !== PLAYER_X) {
        return;
    }
    
    makeMove(cellIndex, PLAYER_X);
    
    if (gameActive && currentPlayer === PLAYER_O) {
        // Add slight delay for AI move to feel more natural
        statusDisplay.textContent = 'AI is thinking...';
        setTimeout(makeAIMove, 500);
    }
}

// Make a move
function makeMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add('taken');
    cell.classList.add(player.toLowerCase());
    
    const result = checkGameResult();
    
    if (result) {
        handleGameEnd(result);
    } else {
        currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
        updateStatus();
    }
}

// AI move using minimax algorithm
function makeAIMove() {
    if (!gameActive) return;
    
    const bestMove = findBestMove();
    makeMove(bestMove, PLAYER_O);
}

// Minimax algorithm to find best move
function minimax(boardState, depth, isMaximizing) {
    const winner = checkWinner(boardState);
    
    // Terminal states
    if (winner === PLAYER_O) return 10 - depth;
    if (winner === PLAYER_X) return depth - 10;
    if (isBoardFull(boardState)) return 0;
    
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (boardState[i] === '') {
                boardState[i] = PLAYER_O;
                const score = minimax(boardState, depth + 1, false);
                boardState[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (boardState[i] === '') {
                boardState[i] = PLAYER_X;
                const score = minimax(boardState, depth + 1, true);
                boardState[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

// Find best move for AI
function findBestMove() {
    let bestScore = -Infinity;
    let bestMove = -1;
    
    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            board[i] = PLAYER_O;
            const score = minimax(board, 0, false);
            board[i] = '';
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }
    
    return bestMove;
}

// Check for winner
function checkWinner(boardState) {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return boardState[a];
        }
    }
    return null;
}

// Check if board is full
function isBoardFull(boardState) {
    return boardState.every(cell => cell !== '');
}

// Check game result
function checkGameResult() {
    const winner = checkWinner(board);
    
    if (winner) {
        return {
            type: 'win',
            winner: winner,
            combination: getWinningCombination(board)
        };
    }
    
    if (isBoardFull(board)) {
        return { type: 'draw' };
    }
    
    return null;
}

// Get winning combination
function getWinningCombination(boardState) {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            return combination;
        }
    }
    return null;
}

// Handle game end
function handleGameEnd(result) {
    gameActive = false;
    
    if (result.type === 'win') {
        const winner = result.winner;
        
        // Highlight winning cells
        result.combination.forEach(index => {
            cells[index].classList.add('winner');
        });
        
        if (winner === PLAYER_X) {
            statusDisplay.textContent = '🎉 You won!';
            scores.wins++;
        } else {
            statusDisplay.textContent = '😢 AI won!';
            scores.losses++;
        }
    } else if (result.type === 'draw') {
        statusDisplay.textContent = "🤝 It's a draw!";
        scores.draws++;
    }
    
    updateScoreDisplay();
}

// Update status display
function updateStatus() {
    if (currentPlayer === PLAYER_X) {
        statusDisplay.textContent = 'Your turn (X)';
    } else {
        statusDisplay.textContent = "AI's turn (O)";
    }
}

// Update score display
function updateScoreDisplay() {
    winsDisplay.textContent = scores.wins;
    lossesDisplay.textContent = scores.losses;
    drawsDisplay.textContent = scores.draws;
}

// Reset game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = PLAYER_X;
    gameActive = true;
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winner');
    });
    
    updateStatus();
}

// Initialize the game when DOM is loaded
initGame();
