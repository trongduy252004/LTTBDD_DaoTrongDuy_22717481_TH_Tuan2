//Use .then() and .catch() to handle a Promise that returns a random number.

export function fetchData(): Promise<number> {
    return new Promise((resolve, reject) => {
        const num = Math.random();
        setTimeout(() => {
            if (num > 0.2) {
                resolve(num);
            } else {
                reject("Random number too low!");
            }
        }, 1000);
    });
}
