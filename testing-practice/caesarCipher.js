function caesarChiper(string, key) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const alphabetSplit = alphabet.split("");
    const stringSplit = string.split("");
    
    const newArr = stringSplit.map(char => {
        const uppercase = char == char.toUpperCase();
        const charIndex = alphabetSplit.indexOf(char.toLowerCase());
        const maxLength = alphabet.length
        let desiredIndex = charIndex + key;

        if (charIndex === -1) return char

        if (desiredIndex > (maxLength - 1)) desiredIndex -= maxLength
        
        let desiredCharacter = alphabet[desiredIndex];

        if (uppercase) {
            return desiredCharacter.toUpperCase()
        }

        return desiredCharacter
    })
        
    return newArr.join("")
}

export default caesarChiper;