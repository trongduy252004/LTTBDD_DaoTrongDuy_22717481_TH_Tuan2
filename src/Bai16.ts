import { tripleAfter1s } from "./Bai14";

// 16. Call multiple async functions in parallel using Promise.all().
export async function parallelCalls(): Promise<number[]> {
    return Promise.all([
        tripleAfter1s(2),
        tripleAfter1s(3),
        tripleAfter1s(4)
    ]);
}