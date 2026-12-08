import {capitalize, reverseString} from ".";

test('banana returns B', () => {
    expect(capitalize('banana')).toBe('B');
});

test('ROBOT returns R', () => {
    expect(capitalize('ROBOT')).toBe('R');
});

test('Unicorn returns U', () => {
    expect(capitalize('Unicorn')).toBe('U');
})

test('Banana returns ananaB', () => {
    expect(reverseString('Banana')).toBe('ananaB');
})

test('robot returns tobor', () => {
    expect(reverseString('robot')).toBe('tobor');
});

test('waRRior returns roiRRaw', () => {
    expect(reverseString('waRRior')).toBe('roiRRaw');
});