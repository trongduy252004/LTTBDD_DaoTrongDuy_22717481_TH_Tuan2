// 29. Write an async function queueProcess() that processes tasks sequentially in a queue.
export async function queueProcess(tasks: (() => Promise<any>)[]) {
    const results = [];
    for (const task of tasks) {
        results.push(await task());
    }
    console.log("29. queueProcess results:", results);
}