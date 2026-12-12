import {fibs, fibsRec} from "./fibs.js";

test('fibonacci with 0 or negative is undefined', () => {
    expect(fibs(0)).toEqual(undefined);
    expect(fibs(-10)).toEqual(undefined);

    expect(fibsRec(0)).toEqual(undefined);
    expect(fibsRec(-10)).toEqual(undefined);
})

test('fib(n) return n when n<=1', () => {
    expect(fibs(1)).toEqual([0]);
    expect(fibs(2)).toEqual([0, 1]);

    expect(fibsRec(1)).toEqual([0]);
    expect(fibsRec(2)).toEqual([0, 1]);
})

test('fibonacci with 3', () => {
    expect(fibs(3)).toEqual([0, 1, 1]);

    expect(fibsRec(3)).toEqual([0, 1, 1]);
})

test('fibonacci with 8', () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);

    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
})