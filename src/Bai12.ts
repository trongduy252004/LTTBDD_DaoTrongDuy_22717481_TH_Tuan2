import { simulateTask } from "./Bai5";

// 12. Write an async function that calls simulateTask(2000) and logs the result.
export async function runSimulateTask(): Promise<void> {
    const result = await simulateTask(2000);
    console.log("12. simulateTask(2000) result:", result);
}