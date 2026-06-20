"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  // محاسبه مجموع قیمت
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">

        <h1 className="text-4xl font-bold text-center mb-10">
          سبد خرید 🛒
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-xl text-gray-600 mb-6">
              سبد خرید شما خالی است ❌
            </p>

            <Link
              href="/courses"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              مشاهده دوره‌ها
            </Link>
          </div>
        ) : (
          <>
            {/* محصولات */}
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-xl font-bold">
                      {item.title}
                    </h2>

                    <p className="text-gray-600 mt-2">
                      قیمت:
                      {" "}
                      {item.price.toLocaleString("fa-IR")}
                      {" "}
                      تومان
                    </p>

                    <p className="text-gray-600">
                      تعداد:
                      {" "}
                      {item.quantity}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>

            {/* جمع کل */}
            <div className="bg-white rounded-xl shadow-md p-6 mt-8">
              <div className="flex justify-between items-center text-xl font-bold">
                <span>مجموع پرداخت:</span>

                <span className="text-blue-600">
                  {totalPrice.toLocaleString("fa-IR")} تومان
                </span>
              </div>

              {/* دکمه‌ها */}
              <div className="flex flex-col md:flex-row gap-4 mt-8">

                <Link
                  href="/courses"
                  className="flex-1 text-center bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition"
                >
                  ادامه خرید
                </Link>

                <Link
                  href="/checkout"
                  className="flex-1 text-center bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                >
                  رفتن به صفحه پرداخت
                </Link>

              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}