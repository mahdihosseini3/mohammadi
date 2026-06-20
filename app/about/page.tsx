import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

// داده‌های نمونه برای تیم
const teamMembers = [
  {
    id: 1,
    name: 'سارا احمدی',
    role: 'مدیر عامل و بنیان‌گذار',
    bio: 'با بیش از ۱۰ سال تجربه در حوزه آموزش زبان‌های خارجی.',
    image:'images/proff.jpg',
  },
  {
    id: 2,
    name: 'علی رضایی',
    role: 'مدیر آموزشی',
    bio: 'متخصص برنامه‌ریزی درسی و روش‌های نوین تدریس.',
    image: 'images/prof.jpg',
  },
  {
    id: 3,
    name: 'مریم کمالی',
    role: 'سرپرست اساتید',
    bio: 'دارای مدرک CELTA و تجربه تدریس در دانشگاه‌های معتبر.',
    image: 'images/profff.jpg',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        {/* بخش هیرو (بنر بالا) */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">درباره لیا </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              ما به شما کمک می‌کنیم تا مرزهای زبانی را شکست دهید و به اهدافتان برسید.
            </p>
          </div>
        </section>

        {/* بخش داستان ما */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">داستان لیا</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  لیا در سال ۱۴۰۰ با این ایده تأسیس شد که یادگیری زبان باید برای همه، در هر زمان و مکان، لذت‌بخش و در دسترس باشد. ما معتقدیم که زبان کلید ارتباط با دنیاست و با شکستن موانع آموزشی، می‌توانیم آینده بهتری برای متقاضیان زبان بسازیم.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  تیم ما متشکل از بهترین اساتید و متخصصان تکنولوژی آموزشی است که با بهره‌گیری از جدیدترین متدها، محیطی پویا برای یادگیری شما فراهم کرده‌اند.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src='images/tim.jpg'
                  alt="تیم لیا"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* بخش مأموریت و چشم‌انداز */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                  🎯 مأموریت ما
                </h3>
                <p className="text-gray-700">
                  ارائه آموزش باکیفیت، مقرون‌به‌صرفه و متنوع به تمامی علاقه‌مندان به یادگیری زبان‌های خارجی، با استفاده از تکنولوژی‌های روز دنیا.
                </p>
              </div>
              <div className="p-8 bg-indigo-50 rounded-xl border border-indigo-100">
                <h3 className="text-2xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
                  🔭 چشم‌انداز ما
                </h3>
                <p className="text-gray-700">
                  تبدیل شدن به معتبرترین پلتفرم آموزش زبان در خاورمیانه تا سال ۱۴۰۵ و کمک به ارتباط مؤثر افراد با فرهنگ‌های مختلف.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* بخش تیم ما */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">تیم متخصص ما</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div key={member.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 text-center">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* بخش آمار و ارقام (اختیاری) */}
        <section className="bg-blue-900 text-white py-12">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">+۵۰۰۰</div>
              <div className="text-blue-200">دانش‌آموز فعال</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">+۵۰</div>
              <div className="text-blue-200">دوره آموزشی</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">+۲۰</div>
              <div className="text-blue-200">استاد مجرب</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">۹۸٪</div>
              <div className="text-blue-200">رضایت کاربران</div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}