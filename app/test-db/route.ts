    // app/test-db/route.ts
    import { prisma } from '@/lib/prisma'; // این مسیر باید درست باشه!
    import { NextResponse } from 'next/server';

    export async function GET() {
      try {
        // اینجا مدل `User` رو فرض کردیم. اگه اسم مدل دیتابیس‌ت فرق داره، این قسمت رو اصلاح کن.
        // مثلاً اگه مدل‌ت `Post` هست، بنویس: await prisma.post.create({...})

        // تستِ نوشتن (Create)
        const newUser = await prisma.user.create({
          data: {
            // فرض می‌کنیم فیلدهای `name` و `email` رو در schema.prisma برای مدل User تعریف کردی
            name: `کاربر تستی ${Date.now()}`, // استفاده از timestamp برای یونیک بودن احتمالی
            email: `test-${Date.now()}@example.com`,
          },
          // select: { id: true, name: true, email: true } // فقط این فیلدها رو برگردون (اختیاری)
        });

        // تستِ خواندن (Find Many)
        const allUsers = await prisma.user.findMany({
          take: 10, // فقط ۱۰ تا از آخر رو بیار (اختیاری)
          orderBy: { createdAt: 'desc' } // بر اساس زمان ایجاد، از جدیدترین به قدیمترین (اختیاری)
        });

        // اگر بخوای فقط اطلاعات کاربر جدید رو نشون بدی، از این استفاده کن:
        // const specificUser = await prisma.user.findUnique({
        //   where: { id: newUser.id }
        // });

        return NextResponse.json({
          message: 'عملیات پایگاه داده با موفقیت انجام شد!',
          createdUser: newUser,
          allUsers: allUsers,
          // specificUser: specificUser,
        });

      } catch (error: any) {
        console.error("خطا در اجرای تست دیتابیس:", error);
        // نمایش خطای بهتر به کاربر
        let errorMessage = "خطای ناشناخته در پایگاه داده.";
        if (error.code === 'P2002') { // خطای تکراری بودن مقدار یونیک
          errorMessage = `خطا: مقدار فیلد email تکراری است. لطفاً دوباره امتحان کنید یا یک ایمیل جدید وارد کنید.`;
        } else if (error.message.includes('does not exist')) { // خطای عدم وجود جدول یا ستون
          errorMessage = `خطا: جدول یا ستون مورد نظر در دیتابیس وجود ندارد. احتمالاً migration به درستی اجرا نشده.`;
        } else {
           errorMessage = error.message;
        }

        return NextResponse.json({ error: errorMessage, details: error }, { status: 500 });
      }
    }

    // اگر خواستی POST هم تست کنی (مثلا برای ساخت کاربر با دکمه)
    // export async function POST() { ... }
