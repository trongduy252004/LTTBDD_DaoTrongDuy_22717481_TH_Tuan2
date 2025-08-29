// 25. Create a function downloadFile that simulates downloading a file in 3 seconds and logs when done.
export async function downloadFile(filename: string) {
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log(`25. Downloaded file: ${filename}`);
}