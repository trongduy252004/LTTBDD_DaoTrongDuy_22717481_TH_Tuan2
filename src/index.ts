import { delayedPromise } from "./Bai1";
import { resolveAfter1s } from "./Bai2";
import { rejectAfter1s } from "./Bai3";
import { fetchData } from "./Bai4";
import { simulateTask } from "./Bai5";
import {simulatePromise} from "./Bai6";
import { firstResolved } from './Bai7';
import { promiseChain } from './Bai8';
import { filterEvenNumbers } from './Bai9';
import { promiseWithFinally } from './Bai10';
import { asyncDelayedPromise } from "./Bai11";
import { runSimulateTask } from "./Bai12";
import { tryCatchExample } from "./Bai13";
import { tripleAfter1s } from "./Bai14";
import { sequentialCalls } from "./Bai15";
import { parallelCalls } from "./Bai16";
import { forAwaitExample } from "./Bai17";
import { fetchUser } from "./Bai18";
import { fetchUsers } from "./Bai19";
import { fetchUserWithTimeout } from "./Bai20";
import { fetchTodo } from "./Bai21";
import { fetchMultipleTodos } from "./Bai22";
import { fetchCompletedTodos } from "./Bai23";
import { postData } from "./Bai24";
import { downloadFile } from "./Bai25";
import { wait5Seconds } from "./Bai26";
import { fetchWithRetry } from "./Bai27";
import { batchProcess } from "./Bai28";
import { queueProcess } from "./Bai29";
import { allSettledExample } from "./Bai30";















//1. Create a Promise that returns the string "Hello Async" after 2 seconds.
delayedPromise().then((msg) => {
    console.log("1. Create a Promise that returns the string Hello Async after 2 seconds.");
    console.log(msg); 
})

//2. Write a function that returns a Promise resolving with the number 10 after 1 second.
resolveAfter1s().then((msg) => {
    console.log("2. Write a function that returns a Promise resolving with the number 10 after 1 second.");
    console.log(msg); 
})

//3. Write a function that rejects a Promise with the error "Something went wrong" after 1 second.
rejectAfter1s().then(null, error=>{
    console.log("3. Write a function that rejects a Promise with the error Something went wrong after 1 second.");
    console.log(error);     
})

//4.Use .then() and .catch() to handle a Promise that returns a random number.
fetchData().then((data) => {
    console.log("4. Use .then() and .catch() to handle a Promise that returns a random number.");
    console.log(data);
}).catch((error) => {
    console.error(error);
});

//5. Create a function simulateTask(time) that returns a Promise resolving with "Task done" after time ms.
simulateTask(3000).then((msg) => {
    console.log("5. Create a function simulateTask(time) that returns a Promise resolving with Task done after time ms.");
    console.log(msg);
});

//6. Use Promise.all() to run 3 simulated Promises in parallel and print the result

const promiseA = simulatePromise("A", 4000);
const promiseB = simulatePromise("B", 5000);
const promiseC = simulatePromise("C", 6000);

Promise.all([promiseA, promiseB, promiseC])
    .then((results) => {
        console.log("6. Use Promise.all() to run 3 simulated Promises in parallel and print the result");
        results.forEach(result => console.log(result));
    })
    .catch((error) => {
        console.error("One of the promises failed:", error);
    });

//7. Use Promise.race() to return whichever Promise resolves first.
const promise1 = new Promise<string>(resolve => setTimeout(() => resolve("Promise 1"), 300));
const promise2 = new Promise<string>(resolve => setTimeout(() => resolve("Promise 2"), 100));

firstResolved([promise1, promise2]).then(result => {
    console.log(result); 
});

//8.Create a Promise chain: square the number 2, then double it, then add 5.
promiseChain().then(result => console.log("8.",result));

//9. Write a Promise that reads an array after 1 second and filters even numbers
filterEvenNumbers([1, 2, 3, 4, 5, 6]).then(result => console.log("9.",result));


//10. Use .finally() to log "Done" when a Promise finishes (success or failure)
promiseWithFinally(Promise.resolve(123)).then(console.log);
promiseWithFinally(Promise.reject("error")).catch(console.error);

// 11
asyncDelayedPromise().then(msg => {
    console.log("11. asyncDelayedPromise:", msg);
});

// 12
runSimulateTask();

// 13

tryCatchExample();

// 14
tripleAfter1s(5).then(result => {
    console.log("14. tripleAfter1s(5):", result);
});

// 15
sequentialCalls().then(results => {
    console.log("15. sequentialCalls:", results);
});

// 16
parallelCalls().then(results => {
    console.log("16. parallelCalls:", results);
});

// 17
forAwaitExample();

// 18
fetchUser(7).then(user => {
    console.log("18. fetchUser(7):", user);
});

// 19
fetchUsers([1, 2, 3]).then(users => {
    console.log("19. fetchUsers([1,2,3]):", users);
});

// 20
fetchUserWithTimeout(10)
    .then(user => {
        console.log("20. fetchUserWithTimeout(10):", user);
    })
    .catch(error => {
        console.error("20. fetchUserWithTimeout(10) error:", error.message);
    });

    // 21
fetchTodo().then(todo => {
    console.log("21. fetchTodo:", todo);
});

// 22
fetchMultipleTodos();

// 23
fetchCompletedTodos().then(todos => {
    console.log("23. Completed todos:", todos.slice(0, 3)); // In ra 3 todo đầu tiên cho gọn
});

// 24
postData({ title: "foo", body: "bar", userId: 1 }).then(result => {
    console.log("24. postData result:", result);
});

// 25
downloadFile("test.txt");

// 26
wait5Seconds();

// 27
fetchWithRetry("https://jsonplaceholder.typicode.com/todos/1", 3)
    .then(data => console.log("27. fetchWithRetry result:", data))
    .catch(err => console.error("27. fetchWithRetry error:", err));

// 28
const asyncTask = (n: number) => () => new Promise(resolve => setTimeout(() => resolve(n * 2), 1000));
batchProcess([asyncTask(1), asyncTask(2), asyncTask(3), asyncTask(4), asyncTask(5)]);

// 29
queueProcess([asyncTask(10), asyncTask(20), asyncTask(30)]);

// 30
allSettledExample([
    "https://jsonplaceholder.typicode.com/todos/1",
    "https://jsonplaceholder.typicode.com/invalid-url"
]);