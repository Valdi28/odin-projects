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