import sliding from "./lib";

test('sliding', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    sliding(arr, 1, (arr) => {
            expect(arr.length).toBeLessThan(3);
            const num = arr.reduce((acc, currentValue) => {
                return acc + currentValue;
            }, 0);
            expect(num).toBeLessThanOrEqual(19);
    });
});

test('sliding2', () => {
    const arr = [1, 2, 3, 4, 5];

    const expected = [
        [1],
        [1, 2],
        [1, 2, 3],
        [2, 3, 4],
        [3, 4, 5]
    ]

    let i = 0

    sliding<Number, void>(arr, 3, (arr) => {
            expect(arr.length).toBeLessThanOrEqual(3);
            expect(arr).toStrictEqual(expected[i]);
            i++;
    });
});