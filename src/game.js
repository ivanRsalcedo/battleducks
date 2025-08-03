import Ship from './ship.js';
import { renderBoard } from './dom.js';
import Player from './player.js';

export default function startGame() {
    let gameOver = false;

    const player = Player(false);
    const computer = Player(true);

    const playerBoard = player.gameboard;
    const computerBoard = computer.gameboard;

    const playerContainer = document.querySelector('#player-board');
    const computerContainer = document.querySelector('#computer-board');
    const randomizeBtn = document.querySelector('#randomize-btn');

    randomPlaceShips(playerBoard);
    randomPlaceShips(computerBoard);

    renderBoard(playerBoard.getBoard(), playerContainer);
    renderBoard(computerBoard.getBoard(), computerContainer, false);

    computerContainer.addEventListener('click', (e) => {
        if (gameOver) return;

        const x = Number(e.target.dataset.x);
        const y = Number(e.target.dataset.y);
        if (isNaN(x) || isNaN(y)) return;

        const cellData = computerBoard.getBoard()[y][x];
        if (cellData === 'hit' || cellData === 'miss') return;

        computerBoard.receiveAttack(x, y);
        renderBoard(computerBoard.getBoard(), computerContainer, false);

        if (checkGameOver()) return;

        computerMove();
    });

    function computerMove() {
        const [x, y] = computer.getRandomMove(player.gameboard.getBoard());
        player.gameboard.receiveAttack(x, y);
        renderBoard(player.gameboard.getBoard(), playerContainer);
        checkGameOver();
    }

    function checkGameOver() {
        if (computerBoard.allShipsSunk()) {
            alert("You win!");
            gameOver = true;
            return true;
        }

        if (playerBoard.allShipsSunk()) {
            alert("Computer wins!");
            gameOver = true;
            return true;
        }

        return false;
    }

    randomizeBtn.addEventListener('click', () => {
        playerBoard.reset();
        randomPlaceShips(playerBoard);
        renderBoard(playerBoard.getBoard(), playerContainer);
    });
}

function randomPlaceShips(board) {
    const lengths = [5, 4, 3, 3, 2];
    for (let length of lengths) {
        let placed = false;
        while (!placed) {
            const orientation = Math.random() > 0.5 ? 'horizontal' : 'vertical';
            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);
            const ship = new Ship(length);
            placed = board.placeShip(x, y, ship, orientation);
        }
    }
}