import { delayedPromise } from "./Bai1";

// 11. Convert Exercise 1 into async/await.
export async function asyncDelayedPromise(): Promise<string> {
    return await delayedPromise();
}