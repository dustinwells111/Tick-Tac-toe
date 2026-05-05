"use strict";
class TicTacToe {
    constructor() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameOver = false;
        this.playerScore = 0;
        this.computerScore = 0;
        this.drawScore = 0;
        this.cells = [];
        this.gameInfoElement = document.getElementById('gameInfo');
        this.resetButton = document.getElementById('resetBtn');
        this.playerScoreElement = document.getElementById('playerScore');
        this.computerScoreElement = document.getElementById('computerScore');
        this.drawScoreElement = document.getElementById('drawScore');
        const boardElement = document.getElementById('gameBoard');
        this.cells = Array.from(boardElement.querySelectorAll('.cell'));
        this.initializeEventListeners();
    }
    initializeEventListeners() {
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.playerMove(index));
        });
        this.resetButton.addEventListener('click', () => this.resetGame());
    }
    playerMove(index) {
        if (this.gameOver || this.board[index] !== null) {
            return;
        }
        this.board[index] = 'X';
        this.updateCell(index);
        if (this.checkWinner('X')) {
            this.playerScore++;
            this.updateScoreboard();
            this.gameInfoElement.textContent = '🎉 You Won!';
            this.gameOver = true;
            return;
        }
        if (this.isBoardFull()) {
            this.drawScore++;
            this.updateScoreboard();
            this.gameInfoElement.textContent = "It's a Draw!";
            this.gameOver = true;
            return;
        }
        this.gameInfoElement.textContent = "Computer's Turn...";
        setTimeout(() => this.computerMove(), 500);
    }
    computerMove() {
        const bestMove = this.findBestMove();
        this.board[bestMove] = 'O';
        this.updateCell(bestMove);
        if (this.checkWinner('O')) {
            this.computerScore++;
            this.updateScoreboard();
            this.gameInfoElement.textContent = '🤖 Computer Won!';
            this.gameOver = true;
            return;
        }
        if (this.isBoardFull()) {
            this.drawScore++;
            this.updateScoreboard();
            this.gameInfoElement.textContent = "It's a Draw!";
            this.gameOver = true;
            return;
        }
        this.gameInfoElement.textContent = "Your Turn";
    }
    findBestMove() {
        // Check if computer can win
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === null) {
                this.board[i] = 'O';
                if (this.checkWinner('O')) {
                    this.board[i] = null;
                    return i;
                }
                this.board[i] = null;
            }
        }
        // Check if player can win and block
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === null) {
                this.board[i] = 'X';
                if (this.checkWinner('X')) {
                    this.board[i] = null;
                    return i;
                }
                this.board[i] = null;
            }
        }
        // Prefer center
        if (this.board[4] === null) {
            return 4;
        }
        // Prefer corners
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(i => this.board[i] === null);
        if (availableCorners.length > 0) {
            return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        }
        // Take any available space
        const available = this.board
            .map((cell, index) => (cell === null ? index : -1))
            .filter(index => index !== -1);
        return available[Math.floor(Math.random() * available.length)];
    }
    checkWinner(player) {
        const winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        return winningCombinations.some(combination => combination.every(index => this.board[index] === player));
    }
    isBoardFull() {
        return this.board.every(cell => cell !== null);
    }
    updateCell(index) {
        var _a;
        const cell = this.cells[index];
        cell.textContent = this.board[index];
        cell.classList.add(((_a = this.board[index]) === null || _a === void 0 ? void 0 : _a.toLowerCase()) || '');
        cell.classList.add('disabled');
    }
    updateScoreboard() {
        this.playerScoreElement.textContent = this.playerScore.toString();
        this.computerScoreElement.textContent = this.computerScore.toString();
        this.drawScoreElement.textContent = this.drawScore.toString();
    }
    resetGame() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.gameOver = false;
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'disabled');
        });
        this.gameInfoElement.textContent = 'Your Turn';
    }
}
// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
