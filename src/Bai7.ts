//7. Use Promise.race() to return whichever Promise resolves first.

export function firstResolved<T>(promises: Promise<T>[]): Promise<T> {
    return Promise.race(promises);
}
