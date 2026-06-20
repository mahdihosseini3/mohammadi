'use client';

import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
    }
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">پرداخت</h1>

      <p className="mt-4">
        مبلغ قابل پرداخت: {total.toLocaleString("fa-IR")} تومان
      </p>

      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        پرداخت نهایی ✅
      </button>
    </div>
  );
}