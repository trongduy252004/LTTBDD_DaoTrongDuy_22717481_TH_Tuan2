//10. Use .finally() to log "Done" when a Promise finishes (success or failure)export function promiseWithFinally<T>(promise: Promise<T>): Promise<T> {
  export function promiseWithFinally<T>(promise: Promise<T>): Promise<T> {
    return promise.finally(() => {
        console.log("Done");
    });
}