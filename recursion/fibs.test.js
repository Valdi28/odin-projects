import fibs from "./fibs.js";

test('fib(n) return n when n<=1', () => {
    expect(fibs(1)).toEqual([0]);
    expect(fibs(2)).toEqual([0, 1]);
})

test('fibonacci with 8', () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
})

test('fibonacci with 0 or negative is undefined', () => {
    expect(fibs(0)).toEqual(undefined);
    expect(fibs(-10)).toEqual(undefined);
})