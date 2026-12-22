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
        gb.placeShip([0, 2], [0, 0])

        const expected = {
            ship: {
                length: 3,
            }
        }

        expect(gb.grid[0][0]).toMatchObject(expected);
        expect(gb.grid[1][0]).toMatchObject(expected);
        expect(gb.grid[2][0]).toMatchObject(expected);
    })
    test('placeShip() method horizontally', () => {
        const gb = Gameboard();
        gb.placeShip([2, 0], [0, 0])

        const expected = {
            ship: {
                length: 3,
            }
        }

        expect(gb.grid[0][0]).toMatchObject(expected);
        expect(gb.grid[0][1]).toMatchObject(expected);
        expect(gb.grid[0][2]).toMatchObject(expected);
    })
    test('isValidPlacement()', () => {
        const gb = Gameboard();

        expect(gb.isValidShipPlacement([2, 3], [2, 0])).toBe(true)
        gb.placeShip([2, 0], [0, 0])
        expect(gb.isValidShipPlacement([2, 3], [2, 0])).toBe(false)

    })
})