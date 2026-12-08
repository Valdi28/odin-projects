import main from ".";

test('banana returns B', () => {
    expect(main.capitalize('banana')).toBe('B');
});

test('ROBOT returns R', () => {
    expect(main.capitalize('ROBOT')).toBe('R');
});

test('Unicorn returns U', () => {
    expect(main.capitalize('Unicorn')).toBe('U');
})

test('Banana returns ananaB', () => {
    expect(main.reverseString('Banana')).toBe('ananaB');
})

test('robot returns tobor', () => {
    expect(main.reverseString('robot')).toBe('tobor');
});

test('waRRior returns roiRRaw', () => {
    expect(main.reverseString('waRRior')).toBe('roiRRaw');
});