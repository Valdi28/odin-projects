import { Ship, Gameboard } from './main.js'

describe('Ship factory', () => {
    test('hit() method', () => {
        const ship = Ship(4);
        ship.hit();
        expect(ship.hits).toBe(1)
    })
    test('isSunk(): ship is not sunk', () => {
        const ship = Ship(2);
        ship.hit();

        expect(ship.isSunk()).toBe(false);

        ship.hit();
        expect(ship.isSunk()).toBe(true);

    })
})

describe('Gameboard factory', () => {
    test('placeShip() method vertically', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Submarine');
        gb.placeShip(ship, [0, 2], [0, 0])

        expect(gb.getShipCoords(ship)).toEqual([[0, 0], [0, 1], [0, 2]])
        expect(ship.isPlaced).toBe(true);

        const ship2 = gb.getShip('Submarine');
        expect(gb.placeShip(ship2, [0, 1], [0, 5])).toBe(-1)
    })
    test('placeShip() method horizontally', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Carrier');
        gb.placeShip(ship, [0, 0], [4, 0])

        expect(gb.getShipCoords(ship)).toEqual([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]])
        expect(ship.isPlaced).toBe(true);

        const ship2 = gb.getShip('Submarine');
        expect(gb.placeShip(ship2, [1, 0], [5, 0])).toBe(-1)
    })
    test('isValidShipPlacement()', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Submarine')

        expect(gb.isValidShipPlacement([2, 3], [2, 0])).toBe(true)
        gb.placeShip(ship, [2, 0], [0, 0])
        expect(gb.isValidShipPlacement([2, 3], [2, 0])).toBe(false)

        const gb2 = Gameboard();

        expect(gb2.isValidShipPlacement([0, 0], [2, 0])).toBe(true)

    })
    test('receiveAttack()', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Submarine')
        gb.placeShip(ship, [2, 0], [0, 0])

        expect(gb.grid[0][2].attacked).toBe(false)
        gb.receiveAttack([2, 0])

        expect(gb.grid[0][2].attacked).toBe(true)
        expect(gb.grid[0][2].ship.hits).toBe(1)
    })
    test('allShipsSunk()', () => {
        const gb = Gameboard();
        const ship1 = gb.getShip('Submarine')
        const ship2 = gb.getShip('Destroyer')

        expect(gb.allShipsSunk()).toBe(true)
        gb.placeShip(ship1, [2, 0], [0, 0])
        gb.placeShip(ship2, [2, 1], [0, 1])

        gb.receiveAttack([0, 0])
        expect(gb.allShipsSunk()).toBe(false)
        gb.receiveAttack([1, 0])
        gb.receiveAttack([2, 0])
        gb.receiveAttack([0, 1])
        gb.receiveAttack([1, 1])
        gb.receiveAttack([2, 1])

        expect(gb.allShipsSunk()).toBe(true)

    })
    test('getShip(name)', () => {
        const gb = Gameboard();
        expect(gb.getShip('Carrier')).toEqual(expect.objectContaining({
            name: "Carrier"
        }));
        expect(gb.getShip('Patrol Boat')).toEqual(expect.objectContaining({
            name: "Patrol Boat"
        }));
        expect(gb.getShip('Non existent ship')).toBe(-1);
    })
    test('getShipCoords(ship)', () => {
        const gb = Gameboard();
        const ship1 = gb.getShip('Destroyer')
        expect(gb.getShipCoords(ship1)).toBe(-1);
        gb.placeShip(ship1, [0, 0], [2, 0]);
        expect(gb.getShipCoords(ship1)).toEqual([[0, 0], [1, 0], [2, 0]]);

        const ship2 = gb.getShip('Carrier');
        expect(gb.getShipCoords(ship2)).toBe(-1);
        gb.placeShip(ship2, [0, 1], [0, 5]);
        expect(gb.getShipCoords(ship2)).toEqual([[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]);
    })
    test('deleteShipFromGrid(ship)', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Carrier');
        gb.placeShip(ship, [0, 0], [4, 0])
        gb.deleteShipFromGrid(ship)

        expect(ship.isPlaced).toBe(false);
        expect(gb.getShipCoords(ship)).toEqual(-1);
    })
    test('rotateShip(ship): happy path 1', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Battleship');

        gb.placeShip(ship, [5, 5], [5, 8]);

        gb.rotateShip([5, 6])
        expect(gb.getShipCoords(ship)).toEqual([[4, 6], [5, 6], [6, 6], [7, 6]])
        gb.rotateShip([5, 6])
        expect(gb.getShipCoords(ship)).toEqual([[5, 5], [5, 6], [5, 7], [5, 8]])
    })
    test('rotateShip(ship): handle overflowing', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Battleship');

        gb.placeShip(ship, [0, 0], [0, 3]);

        gb.rotateShip([0, 2])
        expect(gb.getShipCoords(ship)).toEqual([[0, 2], [1, 2], [2, 2], [3, 2]])
    })
    test('rotateShip(ship): handle overflowing 2', () => {
        const gb = Gameboard();
        const ship = gb.getShip('Carrier');
        const ship2 = gb.getShip('Destroyer');

        gb.placeShip(ship, [0, 9], [4, 9]);
        gb.placeShip(ship2, [3, 2], [3, 4]);

        gb.rotateShip([3, 9])
        expect(gb.getShipCoords(ship)).toEqual([[3, 5], [3, 6], [3, 7], [3, 8], [3, 9]])
    })
})