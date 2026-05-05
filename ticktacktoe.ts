class TicTacToe {
    private board: (string | null)[] = Array(9).fill(null);
    private currentPlayer: 'X' | 'O' = 'X';
    private gameOver: boolean = false;
    private playerScore: number = 0;
    private computerScore: number = 0;
    private drawScore: number = 0;

    private cells: HTMLElement[] = [];
    private gameInfoElement: HTMLElement;
    private resetButton: HTMLElement;
    private playerScoreElement: HTMLElement;
    private computerScoreElement: HTMLElement;
    private drawScoreElement: HTMLElement;

    constructor() {
        this.gameInfoElement = document.getElementById('gameInfo')!;
        this.resetButton = document.getElementById('resetBtn')!;
        this.playerScoreElement = document.getElementById('playerScore')!;
        this.computerScoreElement = document.getElementById('computerScore')!;
        this.drawScoreElement = document.getElementById('drawScore')!;

        const boardElement = document.getElementById('gameBoard')!;
        this.cells = Array.from(boardElement.querySelectorAll('.cell'));

        this.initializeEventListeners();
    }

    private initializeEventListeners(): void {
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.playerMove(index));
        });

        this.resetButton.addEventListener('click', () => this.resetGame());
    }

    private playerMove(index: number): void {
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

    private computerMove(): void {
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

    private findBestMove(): number {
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

    private checkWinner(player: string): boolean {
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

        return winningCombinations.some(combination =>
            combination.every(index => this.board[index] === player)
        );
    }

    private isBoardFull(): boolean {
        return this.board.every(cell => cell !== null);
    }

    private updateCell(index: number): void {
        const cell = this.cells[index];
        cell.textContent = this.board[index];
        cell.classList.add(this.board[index]?.toLowerCase() || '');
        cell.classList.add('disabled');
    }

    private updateScoreboard(): void {
        this.playerScoreElement.textContent = this.playerScore.toString();
        this.computerScoreElement.textContent = this.computerScore.toString();
        this.drawScoreElement.textContent = this.drawScore.toString();
    }

    private resetGame(): void {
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
