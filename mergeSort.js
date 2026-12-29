export const mergeSort = (array) => {
    if (array.length < 2) return array;

    const low = 0;
    const high = array.length - 1;
    const mid = Math.floor((low + high) / 2);

    const left = array.slice(low, mid + 1);
    const right = array.slice(mid + 1, high + 1);
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);

    const sorted = merge(sortedLeft, sortedRight);
    return sorted;
};

function merge(a, b) {
    const merged = [];

    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            merged.push(a[i++]);
        } else {
            merged.push(b[j++]);
        }
    }

    for (; i < a.length; i++) {
        merged.push(a[i]);
    }
    for (; j < b.length; j++) {
        merged.push(b[j]);
    }

    return merged;
}
