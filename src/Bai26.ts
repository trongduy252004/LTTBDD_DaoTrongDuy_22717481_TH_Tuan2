// 26. Use async/await with setTimeout to simulate a 5-second wait.
export async function wait5Seconds() {
    await new Promise(resolve => setTimeout(resolve, 5000));
    console.log("26. Waited 5 seconds");
}