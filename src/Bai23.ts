// 23. Write an async function that fetches a list of todos and filters out those that are not completed.
export async function fetchCompletedTodos() {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();
    return todos.filter((todo: any) => todo.completed);
}