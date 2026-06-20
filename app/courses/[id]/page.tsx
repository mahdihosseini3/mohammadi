import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses } from '../../data/courses';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

// تابعی برای گرفتن پارامترهای URL
interface Props {
  params: {
    id: string;
  };
}

export default function CourseDetail({ params }: Props) {
  // تبدیل آیدی از رشته به عدد
  const courseId = Number(params.id);
  
  // پیدا کردن دوره مربوطه
  const course = courses.find((c) => c.id === courseId);

  // اگر دوره پیدا نشد، صفحه ۴۰۴ را نمایش بده
  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        {/* دکمه بازگشت به لیست */}
        <Link 
          href="/courses" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
        >
          &larr; بازگشت به لیست دوره‌ها
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* بخش تصویر */}
            <div className="relative h-64 md:h-auto">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-yellow-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                {course.level}
              </div>
            </div>

            {/* بخش اطلاعات */}
            <div className="p-8 flex flex-col justify-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              
              <div className="flex items-center gap-4 text-gray-600 mb-6">
                <span className="flex items-center gap-1">
                  ⏱ {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  📊 سطح: {course.level}
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                {course.description}
                <br /><br />
                در این دوره شما با اصول اولیه و پیشرفته زبان آشنا خواهید شد. 
                شامل تمرین‌های عملی، ویدیوهای آموزشی و تمرین‌های مکالمه است.
              </p>

              <div className="mt-auto">
                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg">
                  ثبت‌نام در دوره
                </button>
                <p className="text-center text-gray-500 text-sm mt-3">
                  دسترسی فوری به محتوای دوره پس از خرید
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* بخش سرفصل‌های دوره (نمونه) */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">سرفصل‌های دوره</h2>
          <div className="bg-white rounded-lg shadow p-6 space-y-4">
            {[1, 2, 3, 4].map((week) => (
              <div key={week} className="border-b border-gray-100 pb-4 last:border-0">
                <h3 className="font-bold text-gray-800">هفته {week}: {course.level === 'مبتدی' ? 'مقدمات' : 'پیشرفت'}</h3>
                <p className="text-gray-600 text-sm mt-1">
                  آموزش واژگان کلیدی، گرامر پایه و تمرین‌های شنیداری.
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}