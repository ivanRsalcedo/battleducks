import Ship from './ship.js';

export function renderBoard(boardData, containerElement, showShips = true) {
    containerElement.innerHTML = '';

    for (let y = 0; y < 10; y++) {
        for (let x = 0; x < 10; x++) {
            const cellData = boardData[y][x];
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;

            if (cellData === 'hit') {
                cell.classList.add('hit');
            } else if (cellData === 'miss') {
                cell.classList.add('miss');
            } else if (showShips && cellData instanceof Ship) {
                cell.classList.add('ship');
            }

            containerElement.appendChild(cell);
        }
    }
}