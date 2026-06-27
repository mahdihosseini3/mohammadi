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
      },
      {
        title: "new",
        content: "post"
      }
    ],
    skipDuplicates: true,
  });

  const courseCount = await prisma.course.count();
  if (courseCount === 0) {
    await prisma.course.createMany({
      data: [
        {
          title: "انگلیسی عمومی",
          teacher: "تیم آموزشی لیا",
          price: 1800000,
          description: "یادگیری اصول اولیه زبان انگلیسی برای مکالمه روزمره.",
          image: "/images/english.jpg",
        },
        {
          title: "آلمانی مقدماتی",
          teacher: "تیم آموزشی لیا",
          price: 1850000,
          description: "شروع یادگیری زبان آلمانی از صفر تا صد.",
          image: "/images/alman.png",
        },
        {
          title: "فرانسوی پیشرفته",
          teacher: "تیم آموزشی لیا",
          price: 1600000,
          description: "تقویت مهارت‌های زبان فرانسوی برای اهداف آکادمیک و کاری.",
          image: "/images/farance.jpg",
        },
        {
          title: "اسپانیایی مکالمه",
          teacher: "تیم آموزشی لیا",
          price: 1500000,
          description: "تمرکز بر مهارت‌های گفتاری زبان اسپانیایی.",
          image: "/images/espania.jpg",
        },
      ],
    });
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());