import { rejectAfter1s } from "./Bai3";

// 13. Handle errors using try/catch with async/await.
export async function tryCatchExample(): Promise<void> {
    try {
        await rejectAfter1s();
    } catch (error) {
        console.log("13. Caught error:", error);
    }
}