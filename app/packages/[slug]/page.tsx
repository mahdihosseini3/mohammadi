"use client";

import { useParams, useRouter } from "next/navigation";
import { packages } from "@/app/data/packages";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useCart } from "@/app/context/CartContext";

export default function PackagePage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const course = packages.find(
    (item) => item.slug === params.slug
  );

  if (!course) {
    return (
      <>
        <Header />

        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-red-500">
            پکیج مورد نظر پیدا نشد
          </h1>
        </main>

        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: course.id,
      title: course.title,
      price: course.price,
      quantity: 1,
    });

    alert("پکیج با موفقیت به سبد خرید اضافه شد");

    router.push("/cart");
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-5xl mx-auto">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">

              {/* تصویر پکیج */}
              <div className="flex justify-center items-start">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full max-w-sm h-64 object-cover rounded-2xl shadow-md"
                />
              </div>

              {/* اطلاعات پکیج */}
              <div className="flex flex-col justify-center">

                <h1 className="text-4xl font-bold text-gray-800 mb-6">
                  {course.title}
                </h1>

                <p className="text-gray-600 leading-8 mb-8">
                  {course.description}
                </p>

                <div className="space-y-4 mb-8">

                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">
                      👨‍🏫 مدرس:
                    </span>

                    <span>
                      {course.teacher}
                    </span>
                  </div>

                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">
                      ⏳ مدت دوره:
                    </span>

                    <span>
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">
                      📚 سطح:
                    </span>

                    <span>
                      {course.level}
                    </span>
                  </div>

                </div>

                <div className="mb-8">
                  <p className="text-3xl font-bold text-blue-600">
                    {course.price.toLocaleString("fa-IR")} تومان
                  </p>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition duration-300"
                >
                  افزودن به سبد خرید 🛒
                </button>

              </div>

            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}