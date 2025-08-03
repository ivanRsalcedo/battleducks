import Gameboard from '../gameboard.js';
import Ship from '../ship.js';

describe('Gameboard', () => {
    let board;

    beforeEach(() => {
        board = Gameboard();
    });

    test('places a ship horizontally', () => {
        const ship = new Ship(3);
        const placed = board.placeShip(0, 0, ship, 'horizontal');
        expect(placed).toBe(true);
        expect(board.getBoard()[0][0]).toBe(ship);
        expect(board.getBoard()[0][1]).toBe(ship);
        expect(board.getBoard()[0][2]).toBe(ship);
    });

    test('fails to place overlapping ships', () => {
        const ship1 = new Ship(3);
        const ship2 = new Ship(3);
        board.placeShip(0, 0, ship1, 'horizontal');
        const result = board.placeShip(0, 0, ship2, 'vertical');
        expect(result).toBe(false);
    });

    test('receiveAttack registers a miss', () => {
        board.receiveAttack(1, 1);
        expect(board.getBoard()[1][1]).toBe('miss');
    });

    test('receiveAttack registers a hit', () => {
        const ship = new Ship(1);
        board.placeShip(0, 0, ship, 'horizontal');
        board.receiveAttack(0, 0);
        expect(board.getBoard()[0][0]).toBe('hit');
        expect(ship.hits).toBe(1);
    });

    test('allShipsSunk true when all are sunk', () => {
        const ship = new Ship(1);
        board.placeShip(0, 0, ship, 'horizontal');
        board.receiveAttack(0, 0);
        expect(board.allShipsSunk()).toBe(true);
    });

    test('reset clears the board', () => {
        const ship = new Ship(1);
        board.placeShip(0, 0, ship, 'horizontal');
        board.reset();
        expect(board.getBoard()[0][0]).toBe('water');
    });
});