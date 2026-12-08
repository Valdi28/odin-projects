function reverseString(string) {
    const charactersArr = string.split("");
    
    return charactersArr.reverse().join("");
}

export default reverseString