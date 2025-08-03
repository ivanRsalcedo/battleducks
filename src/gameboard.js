import Ship from './ship.js';
export default function Gameboard() {
    const board = [];

    for (let y = 0; y < 10; y++) {
        const row = [];
        for (let x = 0; x < 10; x++) {
            row.push('water');
        }
        board.push(row);
    }

    function placeShip(x, y, ship, orientation) {
        const length = ship.length;

        for (let i = 0; i < length; i++) {
            if (orientation === 'horizontal') {
                board[y][x + i] = ship;
            } else if (orientation === 'vertical') {
                board[y + i][x] = ship;
            }
        }
    }

    function receiveAttack(x, y) {
        const target = board[y][x];

        if (target === 'water') {
            board[y][x] = 'miss';
        } else if (target instanceof Ship) {
            target.hit();
            board[y][x] = 'hit';
        }
    }

    function allShipsSunk() {
        for (let row of board) {
            for (let cell of row) {
                if (cell instanceof Ship && !cell.isSunk()) {
                    return false;
                }
            }
        }
        return true;
    }

    return {
        getBoard() { return board; },
        receiveAttack,
        placeShip,
        allShipsSunk
    };
}