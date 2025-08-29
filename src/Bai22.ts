import { fetchTodo } from "./Bai21";

// 22. Call the API multiple times and log the results.
export async function fetchMultipleTodos() {
    const results = await Promise.all([fetchTodo(), fetchTodo(), fetchTodo()]);
    results.forEach((todo, idx) => {
        console.log(`22. Todo ${idx + 1}:`, todo);
    });
}