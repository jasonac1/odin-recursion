export const fibs = (length) => {
    const fibArray = [0, 1];
    if (length === 1) return [fibArray[0]];
    else if (length === 2) return fibArray;
    while (fibArray.length < length) {
        const lastIndex = fibArray.length - 1;
        fibArray.push(fibArray[lastIndex] + fibArray[lastIndex - 1]);
    }
    return fibArray;
};
