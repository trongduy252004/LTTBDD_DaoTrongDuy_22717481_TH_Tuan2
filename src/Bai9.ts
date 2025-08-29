//9. Write a Promise that reads an array after 1 second and filters even numbers
export function filterEvenNumbers(arr: number[]): Promise<number[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const filtered = arr.filter(num => num % 2 === 0);
            resolve(filtered);
        }, 1000);
    });
}
