
export default async function Users() {
    async function getUsers() {
        const res = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        console.log(res);
        return res.json();
    }
    const users = await getUsers();
    console.log('uuuuuuu', users)
    return (
        <div>
            <h1>Users List</h1>

            {users.map((user: any) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}