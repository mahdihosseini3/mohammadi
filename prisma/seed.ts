import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.post.createMany({
    data: [
      {
        title: "آموزش Next.js",
        content: "در این مقاله با مبانی Next.js آشنا می‌شویم."
      },
      {
        title: "شروع کار با Prisma",
        content: "Prisma یک ORM مدرن برای Node.js است."
      },
      {
        title: "ساخت API در Next.js",
        content: "با Route Handler ها API می‌سازیم."
      },{
        title: "new",
        content: "post"
      }
    ]
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());