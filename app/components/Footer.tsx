export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-xl font-bold mb-4 text-blue-400">لیا</h4>
          <p className="text-gray-400">
            پلتفرم آموزش آنلاین زبان با بهترین اساتید و روش‌های نوین آموزشی.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-bold mb-4 text-blue-400">دسترسی سریع</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white">صفحه اصلی</a></li>
            <li><a href="#" className="hover:text-white">دوره‌های آموزشی</a></li>
            <li><a href="#" className="hover:text-white">بلاگ</a></li>
            <li><a href="#" className="hover:text-white">سوالات متداول</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-bold mb-4 text-blue-400">تماس با ما</h4>
          <p className="text-gray-400">ایمیل: lia@gmail.com</p>
          <p className="text-gray-400">تلفن: ۰۲۱-۸۸۸۸۸۸۸۸</p>
          <p className="text-gray-400">آدرس: کرمان، میدان آزادی</p>
        </div>
      </div>
      <div className="text-center mt-8 text-gray-500 text-sm">
         1405 آموشگاه لیا. تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}