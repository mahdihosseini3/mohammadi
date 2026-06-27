"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
 const { cart = [] } = useCart(); // 🛡 fallback
  const cartItemsCount = cart.length;


  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        <Link href="/" className="text-2xl font-bold text-blue-600">
          🌍 لیا پلی به سوی موفقیت
        </Link>

        <nav className="hidden md:flex space-x-6 space-x-reverse ">
          <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
            خانه
          </Link>
          <Link href="/courses" className="text-gray-700 hover:text-blue-600 transition">
            دوره‌ها
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-600 transition  ">
             درباره ما          
          </Link>
          
          <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition px-4 ">

            تماس باما
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-700 hover:text-blue-600 transition"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l1.5-7H6.4M7 13L5.5 6M7 13l-2 9m12-9l2 9m-8 0h4"
              />
            </svg>

            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {cartItemsCount}
              </span>
            )}
          </Link>

          <div className="space-x-2 space-x-reverse">
            <Link href="/login">
              <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50 transition">
                ورود
              </button>
            </Link>
            <Link href="/register">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                ثبت‌نام
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}