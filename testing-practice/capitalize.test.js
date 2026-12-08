import capitalize from "./capitalize";

test('banana returns B', () => {
    expect(capitalize('banana')).toBe('B');
});

test('ROBOT returns R', () => {
    expect(capitalize('ROBOT')).toBe('R');
});

test('Unicorn returns U', () => {
    expect(capitalize('Unicorn')).toBe('U');
})