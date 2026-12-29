import { fibs } from "./fibs";

describe("fibs", () => {
    test("returns first fib", () => {
        expect(fibs(1)).toEqual([0]);
    });
    test("returns first 2 fibs", () => {
        expect(fibs(2)).toEqual([0, 1]);
    });
    test("returns first 8 fibs", () => {
        expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
    test("returns first 21 fibs", () => {
        expect(fibs(21)).toEqual([
            0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987,
            1597, 2584, 4181, 6765,
        ]);
    });
});
