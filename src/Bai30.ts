// 30. Use async/await + Promise.allSettled() to handle multiple API calls and display their success/failure status.
export async function allSettledExample(urls: string[]) {
    const promises = urls.map(url => fetch(url));
    const results = await Promise.allSettled(promises);
    results.forEach((result, idx) => {
        if (result.status === "fulfilled") {
            console.log(`30. API ${idx + 1} succeeded`);
        } else {
            console.log(`30. API ${idx + 1} failed:`, result.reason);
        }
    });
}