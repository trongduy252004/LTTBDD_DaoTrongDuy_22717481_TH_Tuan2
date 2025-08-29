import { tripleAfter1s } from "./Bai14";

// 15. Call multiple async functions sequentially using await.
export async function sequentialCalls(): Promise<number[]> {
    const a = await tripleAfter1s(2);
    const b = await tripleAfter1s(3);
    const c = await tripleAfter1s(4);
    return [a, b, c];
}