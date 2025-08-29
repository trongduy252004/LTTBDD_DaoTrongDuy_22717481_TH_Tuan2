// 14. Write an async function that takes a number, waits 1 second, and returns the number × 3.
export async function tripleAfter1s(num: number): Promise<number> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return num * 3;
}