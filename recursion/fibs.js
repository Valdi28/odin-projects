function fibs(n) {
    if (n<=0) return
    if (n==1) return [0]
    if (n==2) return [0, 1]

    const returnedArr = [0, 1];

    for (let i = 2; i<n; i++) {
        const firstNum = returnedArr[i-1];
        const secondNum = returnedArr[i-2]

        returnedArr.push(firstNum + secondNum)
    }
    
    return returnedArr
}

function fibsRec(n) { // f(3) = [0, 1, 1]
    if (n <= 0) return
    if (n==1) return [0]
    if (n==2) return [0, 1]
    
    const firstNumArray = fibsRec(n-2);
    const secondNumArray = fibsRec(n-1);
    
    return [].concat(secondNumArray, firstNumArray[n-3] + secondNumArray[n-2])
}

export {fibs, fibsRec}