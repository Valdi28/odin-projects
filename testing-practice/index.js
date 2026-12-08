const main = {};

main.capitalize = function (string) {
    return string[0].toUpperCase()
}

main.reverseString = function (string) {
    const charactersArr = string.split("");
    
    return charactersArr.reverse().join("");
}

export default main;