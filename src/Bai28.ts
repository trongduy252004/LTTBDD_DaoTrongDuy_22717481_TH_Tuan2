// 28. Write an async function batchProcess() that processes 5 async tasks at once (use Promise.all).
export async function batchProcess(tasks: (() => Promise<any>)[]) {
    const results = await Promise.all(tasks.map(task => task()));
    console.log("28. batchProcess results:", results);
}