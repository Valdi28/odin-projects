import reverseString from "./reverseString";

test('Banana returns ananaB', () => {
    expect(reverseString('Banana')).toBe('ananaB');
})

test('robot returns tobor', () => {
    expect(reverseString('robot')).toBe('tobor');
});

test('waRRior returns roiRRaw', () => {
    expect(reverseString('waRRior')).toBe('roiRRaw');
});