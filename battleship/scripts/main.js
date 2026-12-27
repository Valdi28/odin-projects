function Ship(length, name) {
    const ship = {};

    ship.length = length;
    ship.name = name;
    ship.hits = 0;
    ship.orientation = "horizontal";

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
    gb.id = crypto.randomUUID();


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

    function isValidCoord(coord) {
        if (coord.length !== 2) return false;

        if (coord[0] < 0 || coord[1] < 0 || coord[0] >= 10 || coord[1] >= 10) {
            return false
        }
        return true
    }

    gb.isValidShipPlacement = function (startCoords, endCoords) {
        if (!isValidCoord(startCoords) || !isValidCoord(endCoords)) return false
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
        if (gb.getShipCoords(ship).length>0) {
            const oldFirst = gb.getShipCoords(ship)[0];
            const oldLast = gb.getShipCoords(ship)[gb.getShipCoords(ship).length-1];
            this.deleteShipFromGrid(ship)
            if (!this.isValidShipPlacement(startCoords, endCoords)) {
                gb.placeShip(ship, oldFirst, oldLast);
                return -1
            };
        }
        if (!this.isValidShipPlacement(startCoords, endCoords)) return -1;

        const horizontalChange = endCoords[0] - startCoords[0];
        const verticalChange = endCoords[1] - startCoords[1];

        if (verticalChange && horizontalChange) return -1;
        const change = horizontalChange ? horizontalChange : verticalChange

        if (ship.length !== Math.abs(change) + 1) return -1;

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

    gb.rotateShip = function (cellCoords) {
        const [x, y] = cellCoords
        const cell = this.grid[y][x]
        const ship = cell.ship;

        if (!ship) return -1

        const coords = this.getShipCoords(ship);
        const first = coords[0]
        const last = coords[coords.length - 1]
        const initialOrientation = first[0] == last[0] ? "vertical" : "horizontal"
        this.deleteShipFromGrid(ship);

        const diff = initialOrientation == "vertical" ? y - first[1] : x - first[0];

        const newFirst = initialOrientation == "vertical" ?
            [x - diff, y] :
            [x, y - diff];
        const newLast = initialOrientation == "vertical" ?
            [newFirst[0] + (ship.length - 1), y] :
            [x, newFirst[1] + (ship.length - 1)];

        function moveBy(quantity) {
            if (initialOrientation == "vertical") {
                newFirst[0] += quantity;
                newLast[0] += quantity;
            } else {
                newFirst[1] +=quantity;
                newLast[1] += quantity;
            }
        }

        function getFormerCells() {
            const coords = [];
            for (let i = 0; i < diff; i++) {
                if (initialOrientation == "horizontal") {
                    coords.push([newFirst[0], newFirst[1] + i])
                } else {
                    coords.push([newFirst[0] + i, newFirst[1]])
                }
            }

            return coords
        }

        function getNextCells() {
            const coords = [];
            for (let i = 0; i <= diff+1; i++) {
                
                if (initialOrientation == "horizontal") {
                    coords.push([newLast[0], newLast[1] - i])
                } else {
                    coords.push([newLast[0] - i, newLast[1]])
                }
            }
            coords.pop()
            return coords.reverse()
        }
        

        while (getFormerCells().length>0 &&!this.isValidShipPlacement(getFormerCells()[0], getFormerCells()[getFormerCells().length - 1])) {
            moveBy(1)
        }
        
        while (getNextCells().length>0 &&!this.isValidShipPlacement(getNextCells()[0], getNextCells()[getNextCells().length - 1])) {
            moveBy(-1)
        }

        if (this.isValidShipPlacement(newFirst, newLast)) {
            ship.orientation = initialOrientation === "horizontal" ? "vertical" : "horizontal"
            
            this.placeShip(ship, newFirst, newLast);
        } else {
            this.placeShip(ship, first, last);
            return -1;
        }
    }

    gb.generateRandomGrid = function () {
        gb.ships.forEach(ship => {
            while (true) {
                const orientation = Math.random() > 0.5 ? "horizontal" : "vertical"
                ship.orientation = orientation;
                const xRange = orientation === "horizontal" ? 9 - ship.length : 9;
                const yRange = orientation === "horizontal" ? 9 : 9 - ship.length;
                    
                const startCoords = [Math.round(Math.random()*xRange), Math.round(Math.random()*yRange)];
                const endCoords = orientation === "horizontal" ?
                                    [startCoords[0]+ship.length-1, startCoords[1]] :
                                    [startCoords[0], startCoords[1]+ship.length-1]
                if (this.isValidShipPlacement(startCoords, endCoords)) {
                    this.placeShip(ship, startCoords, endCoords);
                    break
                }
            }
        })
    }

    gb.randomAttack = function () {
        let x = Math.round(Math.random() * 9)
        let y = Math.round(Math.random() * 9)
        while (gb.grid[y][x].isPlaced) {
            x = Math.round(Math.random() * 9)
            y = Math.round(Math.random() * 9)
        }
        gb.receiveAttack([x, y])
        return [x, y]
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
export { Ship, Gameboard, Player }