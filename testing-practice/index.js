function capitalize(string) {
    return string[0].toUpperCase()
}

function reverseString(string) {
    const charactersArr = string.split("");
    
    return charactersArr.reverse().join("");
}

export {capitalize, reverseString}