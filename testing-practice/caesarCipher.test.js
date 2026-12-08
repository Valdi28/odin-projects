import caesarChiper from "./caesarCipher"

test('no edge cases', () => {
    expect(caesarChiper('hello', 3)).toBe('khoor')
})

test('returning to the beggining of alphabet', () => {
    expect(caesarChiper('abcdefghijklmnopqrstuvwxyz', 3)).toBe('defghijklmnopqrstuvwxyzabc')
})

test('key 0 returns the same string', () => {
    expect(caesarChiper('abcdefghijklmnopqrstuvwxyz', 0)).toBe('abcdefghijklmnopqrstuvwxyz')
})

test('case preservation', () => {
    expect(caesarChiper('hEEllo', 2)).toBe('jGGnnq')
})

test('punctuation', () => {
    expect(caesarChiper('Hello, World!', 3)).toBe('Khoor, Zruog!')
})