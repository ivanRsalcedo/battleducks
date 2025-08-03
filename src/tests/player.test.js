import Player from '../player.js';
import Ship from '../ship.js';

describe('Player factory', () => {
    test('creates a player with a gameboard', () => {
        const player = Player();
        expect(player).toHaveProperty('gameboard');
        expect(typeof player.gameboard.getBoard).toBe('function');
    });

    test('recognizes computer player', () => {
        const computer = Player(true);
        expect(computer.isComputer).toBe(true);
    });

    test('getRandomMove returns a valid coordinate', () => {
        const player = Player();
        const board = player.gameboard;

        board.placeShip(0, 0, new Ship(2), 'horizontal');

        const move = player.getRandomMove(board.getBoard());
        expect(move.length).toBe(2);
        expect(move[0]).toBeGreaterThanOrEqual(0);
        expect(move[0]).toBeLessThan(10);
        expect(move[1]).toBeGreaterThanOrEqual(0);
        expect(move[1]).toBeLessThan(10);
    });
});