"use client";
import { useCart } from "@/app/context/CartContext";
import Link from 'next/link';
import { courses } from '../data/courses';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function CoursesPage() {
  const { addToCart } = useCart();
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4"> دوره‌های آموزشی لیا</h1>
          <p className="text-gray-600">زبان مورد نظر خود را انتخاب کنید و یادگیری را شروع نمایید.</p>
        </div>

        {/* گرید دوره‌ها */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {courses.map((course) => (
            <Link 
              href={`/courses/${course.id}`} 
              key={course.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {course.level}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                  <span className="text-gray-500 text-sm">⏱ {course.duration}</span>
                  <span className="text-blue-600 font-semibold text-sm group-hover:underline">
                    ورود به دوره &larr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
