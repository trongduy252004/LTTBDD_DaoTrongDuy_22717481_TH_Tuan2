//8. Create a Promise chain: square the number 2, then double it, then add 5.
export function promiseChain(): Promise<number> {
    return Promise.resolve(2)
        .then(num => num * num)      // square: 2 * 2 = 4
        .then(num => num * 2)        // double: 4 * 2 = 8
        .then(num => num + 5);       // add 5: 8 + 5 = 13
}