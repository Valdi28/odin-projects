function mergeSort(array) {
    if (array.length <= 1) return array

    let newArray = [];
    const arrayMiddle = Math.round(array.length / 2)
    const split1 = mergeSort(array.slice(0, arrayMiddle))
    const split2 = mergeSort(array.slice(arrayMiddle))
    let i = 0;
    let j = 0;

    while ((i < split1.length) && (j < split2.length)) {
        if (split1[i] < split2[j]) {
            newArray.push(split1[i]);
            i++;
        } else {
            newArray.push(split2[j]);
            j++;
        }
    }
    
    newArray = newArray.concat(split1.slice(i), split2.slice(j))

    return newArray
}

export default mergeSort