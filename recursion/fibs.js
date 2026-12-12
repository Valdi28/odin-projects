function fibs(n) {
    if (n<=0) return undefined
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

export default fibs