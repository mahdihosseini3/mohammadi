// app/api/users/route.ts
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

// این تابع برای متد POST است (ساخت کاربر جدید)
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'نام، ایمیل و رمز عبور الزامی هستند.' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'ایمیل قبلاً ثبت شده است.' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        fullName: name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        createdAt: true,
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
