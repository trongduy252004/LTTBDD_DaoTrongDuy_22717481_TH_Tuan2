import { fetchUser } from "./Bai18";

// 19. Create an async function fetchUsers(ids: number[]) that calls fetchUser for each ID.
export async function fetchUsers(ids: number[]): Promise<{ id: number, name: string }[]> {
    const users = [];
    for (const id of ids) {
        users.push(await fetchUser(id));
    }
    return users;
}