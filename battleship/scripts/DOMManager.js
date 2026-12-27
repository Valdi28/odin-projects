import { Player, Ship } from "./main.js";

function DOMManager() {
    const p1Gameboard = document.querySelector('.gameboard-p1')
    const p2Gameboard = document.querySelector('.gameboard-p2')

    const dom = {};
    let player1;
    let player2;
    let activePlayer;
    let selectedShip = [Ship, 1] / [0, 5]
    let matchStatus = "preparation";

    dom.renderPlayerGameboard = function (player, node) {
        node.innerHTML = "";
        node.dataset.id = player.gameboard.id;

        const rows = document.createElement('div');
        const gameboard = player.gameboard;
        rows.classList.add('rows');

        for (let i = 0; i < 10; i++) {
            const row = document.createElement('div');
            row.classList.add('row');

            for (let j = 0; j < 10; j++) {
                const cell = document.createElement('button');
                cell.classList.add('cell');

                const currentCell = gameboard.grid[i][j]
                cell.dataset.x = currentCell.coords[0]
                cell.dataset.y = currentCell.coords[1]
                cell.onclick = (e) => {
                    if (e.detail > 1) {
                        return;
                    }
                    if (e.ctrlKey) {
                        this.handleShipRotation(player, cell);
                        return;
                    }
                    this.handleCellClick(player, cell);
                }
                cell.ondblclick = (e) => this.handleShipDeletion(player, cell);



                if (currentCell.ship) {
                    cell.classList.add('shipCell')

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
        node.append(rows);
    }

    dom.handleShipDeletion = function (player, cellNode) {
        const x = Number(cellNode.dataset.x)
        const y = Number(cellNode.dataset.y)
        const cell = player.gameboard.grid[y][x];
        const gb = player.gameboard;
        const gameboardNode = cellNode.closest('.gameboard');

        if (cell.ship) {
            gb.deleteShipFromGrid(cell.ship);
            this.renderShips(player)
            this.renderPlayerGameboard(player, gameboardNode);
        }
    }

    dom.handleShipRotation = function (player, cellNode) {
        const x = Number(cellNode.dataset.x)
        const y = Number(cellNode.dataset.y)
        const cell = player.gameboard.grid[y][x];
        const gameboardNode = cellNode.closest('.gameboard');
        const gb = player.gameboard;


        if (cell.ship) {
            gb.rotateShip(cell.coords);
            this.renderPlayerGameboard(player, gameboardNode);
        }
    }

    dom.handleCellClick = function (player, cellNode) {
        const x = Number(cellNode.dataset.x)
        const y = Number(cellNode.dataset.y)
        const cell = player.gameboard.grid[y][x]
        const gameboardNode = cellNode.closest('.gameboard');
        const gb = player.gameboard;

        if (!selectedShip && cell.ship) {
            selectedShip = [cell.ship, cell.coords];
            return;
        }
        if (selectedShip) {
            let start;
            let end;
            if (typeof selectedShip[1] === "number") {
                let diferenceFromStart;
                if (selectedShip[0].orientation == "horizontal") {
                    diferenceFromStart = [selectedShip[1], 0];
                    
                } else {
                    diferenceFromStart = [0, selectedShip[1]]
                }
                start = [x - diferenceFromStart[0], y - diferenceFromStart[1]];
                end = selectedShip[0].orientation === "horizontal" ?
                    [start[0] + selectedShip[0].length-1, y] :
                    [x, start[1] + selectedShip[0].length-1];
            } else if (typeof selectedShip[1] == "object") {
                const shipCoords = gb.getShipCoords(selectedShip[0]);
                const firstShipCord = shipCoords[0];
                const lastShipCord = shipCoords[shipCoords.length - 1];

                const clickedShipCell = shipCoords.filter(coord => coord[0] === selectedShip[1][0] && coord[1] === selectedShip[1][1])[0];
                const diferenceFromStart = [firstShipCord[0] - clickedShipCell[0], firstShipCord[1] - clickedShipCell[1]]
                const diferenceFromEnd = [lastShipCord[0] - clickedShipCell[0], lastShipCord[1] - clickedShipCell[1]]


                start = [x + diferenceFromStart[0], y + diferenceFromStart[1]];
                end = [x + diferenceFromEnd[0], y + diferenceFromEnd[1]];
            }

            gb.placeShip(selectedShip[0], start, end);
            this.renderShips(player);
            this.renderPlayerGameboard(player, gameboardNode);
            selectedShip = null;
        }
    }

    dom.handleShipSelectorClick = function (ship, position) {
        selectedShip = [ship, position];
    }

    dom.renderEnemyGameboard = function (player, node) {
        node.innerHTML = "";
        const rows = document.createElement('rows');
        const gameboard = player.gameboard;
        node.dataset.id = player.gameboard.id;
        rows.classList.add('div');

        for (let i = 0; i < 10; i++) {
            const row = document.createElement('div', {});
            row.classList.add('row');

            for (let j = 0; j < 10; j++) {
                const cell = document.createElement('button');
                cell.classList.add('cell');
                cell.addEventListener('click', (e) => this.handlePlayerAttack(e))

                const currentCell = gameboard.grid[i][j]

                cell.dataset.x = currentCell.coords[0]
                cell.dataset.y = currentCell.coords[1]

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
        node.append(rows);
    }

    dom.renderShips = function (player) {
        const ships = player.gameboard.ships;

        const shipsDOM = document.querySelector('.shipsPicker');
        shipsDOM.innerHTML = "";

        ships.filter(ship => !ship.isPlaced).forEach(ship => {
            const shipDOM = document.createElement('div');
            shipDOM.classList.add('ship', ship.orientation);
            const shipName = ship.name;
            for (let i = 0; i < ship.length; i++) {
                const cell = document.createElement('div');
                cell.classList.add('cell', 'shipCell');
                cell.dataset.name = shipName;
                cell.dataset.position = i;
                cell.onclick = () => this.handleShipSelectorClick(ship, i)

                shipDOM.append(cell);
            }

            shipsDOM.append(shipDOM);
        })
    }

    dom.initMatch = function (matchType) {
        const player1Name = prompt('Player 1 name?', 'Unnamed 1');
        let player2Name;
        player1 = Player(player1Name, "human");

        this.renderShips(player1)
        if (matchType == "pvp") {
            player2Name = prompt('Player 2 name?', 'Unnamed 2');
            player2 = Player(player2Name, "human");
        } else if (matchType = "bot") {
            player2Name = "BOT"
            player2 = Player(player2Name, "bot")
        }

        player2.gameboard.generateRandomGrid()

        this.renderPlayerGameboard(player1, p1Gameboard)
        this.renderEnemyGameboard(player2, p2Gameboard)

        activePlayer = Math.random() > 0.5 ? player1 : player2;
        const p1name = document.querySelector('.p1-name')
        p1name.textContent = player1Name
        const p2name = document.querySelector('.p2-name')
        p2name.textContent = player2Name
        if (activePlayer === player1) {
            p1name.classList.add('active')
        } else {
            p2name.classList.add('active')
        }
    }

    dom.handleBotTurn = function () {
        let randomAttack = player1.gameboard.randomAttack();
        
        let x = randomAttack[0];
        let y = randomAttack[1];
        const p1Gb = document.querySelector('.gameboard-p1')
        
        while (player1.gameboard.grid[y][x].ship) {
            randomAttack = player1.gameboard.randomAttack();
            x = randomAttack[0];
            y = randomAttack[1];
        }
        this.renderPlayerGameboard(player1, p1Gb)

        this.switchActivePlayer();

        if (player1.gameboard.allShipsSunk()) {
            alert('Bot won!!!')
        }
    }

    dom.switchActivePlayer = function () {
        if (activePlayer === player1) {
            activePlayer = player2;
        } else {
            activePlayer = player1;
        };
        const p1name = document.querySelector('.p1-name')
        const p2name = document.querySelector('.p2-name')
        if (activePlayer === player1) {
            p1name.classList.add('active')
            p2name.classList.remove('active');
        } else {
            p1name.classList.remove('active');
            p2name.classList.add('active');
        }

        if (activePlayer === player2) {
            this.handleBotTurn()
        }
    }

    dom.handlePlayerAttack = function (e) {
        const cell = e.target;
        const gb = cell.closest('.gameboard') 
        const x = Number(cell.dataset.x)
        const y = Number(cell.dataset.y)

        if (matchStatus == "battle" && activePlayer == player1) {
            player2.gameboard.receiveAttack([x, y]);
            if (!player2.gameboard.grid[y][x].ship) {
                this.switchActivePlayer()
            }
            this.renderEnemyGameboard(player2, gb)
        }

        if (player2.gameboard.allShipsSunk()) {
            alert('Player won!!!')
        }
    }


    dom.handleStartMatchbtn = function (e) {
        const btn = e.target;
        const shipsSelector = document.querySelector('.shipsPicker');

        if (player1.gameboard.ships.every(ship => ship.isPlaced)) {
            btn.remove()
            shipsSelector.remove()
            matchStatus = "battle";
        }

        if (activePlayer === player2) {
            this.handleBotTurn()
        }
    }

    return dom
}

const dom = DOMManager()

document.addEventListener('DOMContentLoaded', () => {
    dom.initMatch("bot");

})

const startMatchBtn = document.querySelector('.start-match');
startMatchBtn.addEventListener('click', (e) => dom.handleStartMatchbtn(e))