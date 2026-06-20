// app/api/users/route.ts
import { prisma } from '@/lib/prisma'; // مسیر import را با توجه به ساختار پروژه خودت تنظیم کن
import { NextResponse } from 'next/server';

// این تابع برای متد POST است (ساخت کاربر جدید)
export async function POST(request: Request) {
  try {
    const body = await request.json(); // دریافت اطلاعات کاربر از بدنه درخواست

    // دریافت اطلاعات مورد نیاز از بدنه درخواست
    const { name, email } = body;

    // بررسی اینکه آیا نام و ایمیل ارسال شده‌اند یا نه (اختیاری ولی توصیه می‌شود)
    if (!name || !email) {
      return NextResponse.json(
        { error: 'نام و ایمیل الزامی هستند.' },
        { status: 400 } // Bad Request
      );
    }

    // ساخت کاربر جدید در دیتابیس با استفاده از Prisma
    const newUser = await prisma.user.create({
      data: {
        fullName: name,
        email: email,
        // createdAt به صورت خودکار با default(now()) تنظیم می‌شود
      },
    });

    // ارسال پاسخ موفقیت‌آمیز با اطلاعات کاربر جدید
    return NextResponse.json(
      {
        message: 'کاربر با موفقیت ایجاد شد!',
        user: newUser,
      },
      { status: 201 } // Created
    );

  } catch (error: any) {
    console.error("خطا در ساخت کاربر:", error);

    // مدیریت خطاهای رایج Prisma
    let errorMessage = "خطای ناشناخته در سرور.";
    if (error.code === 'P2002') { // خطای تکراری بودن مقدار یونیک (مثلاً ایمیل تکراری)
      errorMessage = `خطا: ایمیل '${(error.meta as any)?.target[0]}' تکراری است.`;
    } else if (error.message.includes('does not exist')) { // خطای عدم وجود جدول
      errorMessage = `خطا: جدول 'User' در دیتابیس وجود ندارد. migration را اجرا کرده‌اید؟`;
    } else {
      errorMessage = error.message; // نمایش پیام خطای اصلی در صورت ناشناخته بودن
    }

    // ارسال پاسخ خطا
    return NextResponse.json(
      { error: errorMessage, details: error },
      { status: 500 } // Internal Server Error
    );
  }
}

// اگر می‌خواهی متدهای دیگر مثل GET را هم در همین فایل داشته باشی:
// export async function GET() { ... }
