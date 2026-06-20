import Header from './components/Header';
import Footer from './components/Footer';
import CourseCard from './components/CourseCard';
import { prisma } from "@/lib/prisma";

export default async  function Home() {
    const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* هدر */}
      <Header />

      <main className="flex-grow">
        {/* بخش هیرو (بنر اصلی) */}
        <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              دنیای جدیدی از زبان‌ها را کشف کنید
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              با بهترین دوره‌های آنلاین، زبان مورد علاقه خود را در هر زمان و مکانی یاد بگیرید.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="#courses"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition duration-300 shadow-lg"
              >
                شروع یادگیری
              </a>
              <a
                href="/courses"
                className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-600 transition duration-300"
              >
                مشاهده دوره‌ها
              </a>
            </div>
          </div>
        </section>

        {/* بخش ویژگی‌ها */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              چرا لیا را انتخاب کنید؟
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="text-5xl mb-4">🎓</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">اساتید مجرب</h3>
                <p className="text-gray-600">یادگیری از بهترین اساتید زبان‌های خارجی.</p>
              </div>
              <div className="text-center p-6">
                <div className="text-5xl mb-4">📱</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">دسترسی آسان</h3>
                <p className="text-gray-600">یادگیری در هر زمان و مکان با اپلیکیشن موبایل.</p>
              </div>
              <div className="text-center p-6">
                <div className="text-5xl mb-4">📜</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">مدرک معتبر</h3>
                <p className="text-gray-600">دریافت مدرک پایان دوره مورد تایید سازمان‌ها.</p>
              </div>
            </div>
          </div>
        </section>
 <section className="py-16">
          <div className="container mx-auto px-4">

            <h2 className="text-3xl font-bold text-center mb-10">
              دوره‌های آموزشی
            </h2>

            {/* ✅ حالا courses وجود دارد */}
            {courses.length === 0 ? (
              <div className="text-center bg-white p-5 rounded-lg">
                هیچ دوره‌ای وجود ندارد ❌
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}

          </div>
        </section>

        

{/* بخش پکیج‌های ویژه */}
<section className="py-16 bg-blue-50">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
      پکیج‌های ویژه لیا 
    </h2>
    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
      با انتخاب یکی از پکیج‌های ویژه، سریع‌تر به هدف زبانی خود برسید.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* پکیج انگلیسی */}
      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:-translate-y-1 transition-transform">
        <img
          src="/images/english-course.jpg"
          alt="پکیج آموزش زبان انگلیسی"
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">آموزش زبان انگلیسی</h3>
        <p className="text-gray-600 mb-4">
          یادگیری انگلیسی از مبتدی تا پیشرفته با مدرسین بین‌المللی.
        </p>
        <p className="text-blue-600 font-bold text-lg mb-4">1,800,000 تومان</p>
        <a
         href="/packages/english"
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          مشاهده جزئیات
        </a>
      </div>

      {/* پکیج فرانسوی */}
      
      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:-translate-y-1 transition-transform">
        <img
          src="/images/french-course.jpg"
          alt="پکیج آموزش زبان فرانسوی"
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">آموزش زبان فرانسوی</h3>
        <p className="text-gray-600 mb-4">
          مکالمه و گرامر زبان فرانسوی با متد روز اروپا.
        </p>
        <p className="text-blue-600 font-bold text-lg mb-4">1,600,000 تومان</p>
        <a
        href="/packages/french"
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          مشاهده جزئیات
        </a>
      </div>

      {/* پکیج آلمانی */}
      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:-translate-y-1 transition-transform">
        <img
          src="/images/german-course.jpg"
          alt="پکیج آموزش زبان آلمانی"
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">آموزش زبان آلمانی</h3>
        <p className="text-gray-600 mb-4">
          دوره جامع برای مهاجرت، کار و تحصیل در آلمان.
        </p>
        <p className="text-blue-600 font-bold text-lg mb-4">1,850,000 تومان</p>
        <a
         href="/packages/german"
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          مشاهده جزئیات
        </a>
      </div>
    </div>
  </div>
</section>


      </main>
      

      {/* فوتر */}
      <Footer />
    </div>
  );
}