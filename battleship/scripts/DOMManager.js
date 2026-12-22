import { Gameboard, Player, Ship } from "./main.js";

function DOMManager() {
    const dom = {};
    const player1GB = document.querySelector('.gameboard-p1');
    const player2GB = document.querySelector('.gameboard-p2');

    dom.renderPlayerGameboard = function (player, node) {
        const rows = document.createElement('rows');
        const gameboard = player.gameboard;
        rows.classList.add('div');

        for (let i = 0; i < 10; i++) {
            const row = document.createElement('div', {});
            row.classList.add('row');

            for (let j = 0; j < 10; j++) {
                const cell = document.createElement('button');
                cell.classList.add('cell');

                const currentCell = gameboard.grid[i][j]

                if (currentCell.ship) {
                    cell.classList.add('ship')

                    if (currentCell.ship.isSunk()) {
                        cell.classList.add('sunk');
                    }
                }

                if (currentCell.attacked) {
                    cell.textContent = "X";
                }
                row.append(cell);
            }

            rows.append(row);
        }
        node.htmlContent = "";
        node.append(rows);
    }

    dom.renderEnemyGameboard = function (player, node) {
        const rows = document.createElement('rows');
        const gameboard = player.gameboard;
        rows.classList.add('div');

        for (let i = 0; i < 10; i++) {
            const row = document.createElement('div', {});
            row.classList.add('row');

            for (let j = 0; j < 10; j++) {
                const cell = document.createElement('button');
                cell.classList.add('cell');

                const currentCell = gameboard.grid[i][j]

                if (currentCell.attacked) {
                    cell.textContent = "X";

                    if (currentCell.ship) {
                        cell.classList.add('enemy-ship')

                        if (currentCell.ship.isSunk()) {
                            cell.classList.add('enemy-sunk');
                        }
                    }
                }
                row.append(cell);
            }

            rows.append(row);
        }
        node.htmlContent = "";
        node.append(rows);
    }

    return dom
}