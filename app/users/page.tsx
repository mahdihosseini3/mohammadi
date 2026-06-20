import { prisma } from "@/lib/prisma";

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      fullName: true,
      email: true,
      createdAt: true,
    },
  });

  return (
    <div>
      <h1>کاربران</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.fullName}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}