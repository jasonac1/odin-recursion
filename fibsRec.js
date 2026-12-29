export const fibsRec = (length) => {
    if (length === 1) return [0];
    if (length === 2) return [0, 1];
    const fibSubarray = fibsRec(length - 1);
    const lastIndex = fibSubarray.length - 1;
    fibSubarray.push(fibSubarray[lastIndex] + fibSubarray[lastIndex - 1]);
    return fibSubarray;
};
