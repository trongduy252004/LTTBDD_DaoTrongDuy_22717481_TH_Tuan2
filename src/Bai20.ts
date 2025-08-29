import { fetchUser } from "./Bai18";

// 20. Add a timeout: if the API call takes more than 2 seconds, throw an error.
export async function fetchUserWithTimeout(id: number): Promise<{ id: number, name: string }> {
    return Promise.race([
        fetchUser(id),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000))
    ]) as Promise<{ id: number, name: string }>;
}