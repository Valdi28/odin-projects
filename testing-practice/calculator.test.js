import calculator from "./calculator";

test('2 plus 2 equals 4', () => {
    expect(calculator.add(2, 2)).toBe(4);
})

test('adding negatives', () => {
    expect(calculator.add(1, -3)).toBe(-2);
})

test('2 minus 2 equals 0', () => {
    expect(calculator.subtract(2, 2)).toBe(0);
})

test('3 minus -100 equals 103', () => {
    expect(calculator.subtract(3, -100)).toBe(103);
})

test('3 divided by 3 equals 1', () => {
    expect(calculator.divide(3, 3)).toBe(1);
})

test('1 divided by 5 equals 0.2', () => {
    expect(calculator.divide(1, 5)).toBe(0.2);
})

test('1 multiplied by 5 equals 5', () => {
    expect(calculator.multiply(1, 5)).toBe(5);
})

test('2 multiplied by -2 equals -4', () => {
    expect(calculator.multiply(2, -2)).toBe(-4);
})