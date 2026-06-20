import { prisma } from "@/lib/prisma";

export default async function PostsPage() {
  const posts = await prisma.post.findMany();

  return (
    <div>
      <h1>لیست پست‌ها</h1>

      {posts.map((post) => (
        <div key={post.id} className="border p-3 my-2">
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}