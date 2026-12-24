function Ship(length, name) {
    const ship = {};

    ship.length = length;
    ship.name = name;
    ship.hits = 0;

    ship.hit = function () {
        if (this.hits < this.length) {
            this.hits++;
        }
    }
    ship.isSunk = function () {
        return (this.length - this.hits) <= 0
    }

    ship.isPlaced = false;

    return ship;
}

function Gameboard() {
    const gb = {};
    gb.ships = [
        Ship(5, "Carrier"),
        Ship(4, "Battleship"),
        Ship(3, "Destroyer"),
        Ship(3, "Submarine"),
        Ship(2, "Patrol Boat")
    ]

    
    function generateGrid() {
        const grid = [];
        for (let i = 0; i < 10; i++) {
            const row = [];
            for (let j = 0; j < 10; j++) {
                row.push({
                    ship: null,
                    attacked: false,
                    coords: [j, i]
                })
            }
            grid.push(row)
        }
        return grid;
    }
    
    gb.grid = generateGrid();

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

    gb.getShip = function (name) {
        const filteredShips = gb.ships.filter(ship => ship.name === name)
        return filteredShips.length > 0 ? filteredShips[0] : -1;
    }

    gb.placeShip = function (ship, startCoords, endCoords) {
        const horizontalChange = endCoords[0] - startCoords[0];
        const verticalChange = endCoords[1] - startCoords[1];

        if (!this.isValidShipPlacement(startCoords, endCoords)) return -1
        if(this.getShipCoords(ship).length > 0) this.deleteShipFromGrid(ship)


        if (verticalChange && horizontalChange) return -1
        const change = horizontalChange ? horizontalChange : verticalChange

        if (ship.length !== Math.abs(change) + 1) return -1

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

        ship.isPlaced = true;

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

    gb.getShipCoords = function (ship) {
        const shipCoords = [];
        this.grid.forEach(row => row.forEach(cell => {
            if (cell.ship === ship) {
                shipCoords.push(cell.coords)
            }
        }))


        return shipCoords.length > 0 ? shipCoords : -1;
    }

    gb.deleteShipFromGrid = function (ship) {
        const shipCoords = this.getShipCoords(ship);
        if (shipCoords === -1) return -1

        shipCoords.forEach(coord => {
            const x = coord[0];
            const y = coord[1];
            this.grid[y][x].ship = null;
        })
        ship.isPlaced = false;
    }


    return gb;
}

function Player(name, type) {
    const player = {};

    const gb = Gameboard();

    player.name = name;
    player.type = type;
    player.gameboard = gb;

    return player;
}

const gameboard = Gameboard()
const ship = gameboard.getShip('Destroyer');
gameboard.placeShip(ship, [0, 0], [2, 0])

export { Ship, Gameboard, Player }