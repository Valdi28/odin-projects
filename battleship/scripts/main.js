function Ship(length) {
    const ship = {};

    ship.length = length;
    ship.hits = 0;

    ship.hit = function () {
        if (this.hits < this.length) {
            this.hits++;
        }
    }
    ship.isSunk = function () {
        return (this.length - this.hits) <= 0
    }

    return ship;
}

function Gameboard() {
    const gb = {};

    gb.grid = [];
    for (let i = 0; i < 10; i++) {
        const row = [];
        for (let j = 0; j < 10; j++) {
            row.push({
                ship: null,
                attacked: false
            })
        }
        gb.grid.push(row)
    }

    gb.isValidShipPlacement = function (startCoords, endCoords) {
        const horizontalChange = endCoords[0] - startCoords[0];
        const verticalChange = endCoords[1] - startCoords[1];

        if (verticalChange && horizontalChange) return false
        const change = horizontalChange ? horizontalChange : verticalChange
        
        let valid = true;
        const positiveChange = change > 0
        
        for (let i = 0; positiveChange ? i <= change : i >= change; positiveChange ? i++ : i--) {
            
            const y = horizontalChange ?
                startCoords[1] :
                startCoords[1] + i;

            const x = horizontalChange ?
                startCoords[0] + i :
                startCoords[0];

            if (gb.grid[y][x].ship) {
                valid = false;
            }
        }

        return valid

    }

    gb.placeShip = function (startCoords, endCoords) {
        const horizontalChange = endCoords[0] - startCoords[0];
        const verticalChange = endCoords[1] - startCoords[1];

        if (!this.isValidShipPlacement(startCoords, endCoords)) return -1

        if (verticalChange && horizontalChange) return -1
        const change = horizontalChange ? horizontalChange : verticalChange

        const ship = Ship(Math.abs(change) + 1)
        const positiveChange = change > 0

        for (let i = 0; positiveChange ? i <= change : i >= change; positiveChange ? i++ : i--) {

            const y = horizontalChange ?
                startCoords[1] :
                startCoords[1] + i;

            const x = horizontalChange ?
                startCoords[0] + i :
                startCoords[0]

            gb.grid[y][x].ship = ship
        }

        return gb.grid
    }
    gb.receiveAttack = function (coordinates) {
        const cell = gb.grid[coordinates[1]][coordinates[0]]

        cell.attacked = true;
        if (cell.ship) cell.ship.hit();
    }

    gb.allShipsSunk = function () {
        return this.grid.every(row => row.every(cell => {
            return cell.ship ? cell.ship.isSunk() : true
        }))
    }

    return gb;
}

function Player(name, type, gameboard) {
    const player = {};

    player.name = name;
    player.type = type;
    player.gameboard = gameboard;

    return player;
}


export { Ship, Gameboard, Player}