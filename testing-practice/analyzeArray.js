function analyzeArray(array) {
    const analyzedArray = {};

    function getAverage(arr) {
        return arr.reduce((accumulator, current) => accumulator + current) / arr.length
    }

    function getMinOrMaxNumber(arr, minOrMax) {
        let current;

        arr.map(number => {
            if (!current
                || (current > number && minOrMax == "min")
                || (current < number && minOrMax == "max")) {
                current = number;
            }
        })

        return current
    }

    analyzedArray.average = getAverage(array);
    analyzedArray.min = getMinOrMaxNumber(array, "min");
    analyzedArray.max = getMinOrMaxNumber(array, "max");
    analyzedArray.length = array.length

    return analyzedArray;
}

export default analyzeArray;