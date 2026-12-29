import { mergeSort } from "./mergeSort";

describe("mergeSort", () => {
    test("sorts empty list", () => {
        expect(mergeSort([])).toEqual([]);
    });
    test("sorts list of 1 item", () => {
        expect(mergeSort([73])).toEqual([73]);
    });
    test("returns sorted list as sorted", () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });
    test("sorts list", () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
            0, 1, 1, 2, 3, 5, 8, 13,
        ]);
    });
    test("sorts list 2", () => {
        expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
    });
});
