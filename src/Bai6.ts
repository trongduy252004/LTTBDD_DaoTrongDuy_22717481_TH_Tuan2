//. Use Promise.all() to run 3 simulated Promises in parallel and print the result

export function simulatePromise(name: string, delay: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Promise ${name} done after ${delay}ms`);
        }, delay);
    });
}
