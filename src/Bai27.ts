// 27. Write a function fetchWithRetry(url, retries) that retries up to retries times if the API call fails.
export async function fetchWithRetry(url: string, retries: number): Promise<any> {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Fetch failed");
            return await response.json();
        } catch (err) {
            if (i === retries - 1) throw err;
        }
    }
}