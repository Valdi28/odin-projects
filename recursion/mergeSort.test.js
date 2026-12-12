import mergeSort from "./mergeSort"

test('empty array return empty array', () => {
    expect(mergeSort([])).toEqual([])
})

test('sort with one item', () => {
    expect(mergeSort([73])).toEqual([73])
})

test('already sorted array', () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5])
})

test('unsorted array', () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13])
})