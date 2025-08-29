// 21. Use fetch to get data from a public API (e.g., https://jsonplaceholder.typicode.com/todos/1).
export async function fetchTodo() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    return response.json();
}