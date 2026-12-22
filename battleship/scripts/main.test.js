import { Ship } from './main.js'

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