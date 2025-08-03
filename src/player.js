import Gameboard from './gameboard.js';
import Ship from './ship.js';

export default function Player(isComputer = false) {
    const gameboard = Gameboard();

    function getRandomMove(opponentBoard) {
        const validMoves = [];

        for (let y = 0; y < 10; y++) {
            for (let x = 0; x < 10; x++) {
                const cell = opponentBoard[y][x];
                if (cell === 'water' || cell instanceof Ship) {
                    validMoves.push([x, y]);
                }
            }
        }

        const randomIndex = Math.floor(Math.random() * validMoves.length);
        return validMoves[randomIndex];
    }

    return {
        gameboard,
        isComputer,
        getRandomMove
    };
}