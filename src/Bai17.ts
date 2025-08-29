import { tripleAfter1s } from "./Bai14";

// 17. Use for await...of to iterate over an array of Promises.
export async function forAwaitExample(): Promise<void> {
    const promises = [tripleAfter1s(1), tripleAfter1s(2), tripleAfter1s(3)];
    for await (const result of promises) {
        console.log("17. for await...of result:", result);
    }
}