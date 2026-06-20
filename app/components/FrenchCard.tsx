"use client";

import { useCart } from "@/app/context/CartContext";

type Package = {
  id: string;
  title: string;
  price: number;
   quantity: number;
};

export default function FrenchCard() {

  const { addToCart } = useCart();

  const frenchPackage: Package = {
    id: "french-1",
    title: "آموزش زبان فرانسوی",
    price: 1600000,
quantity: 1
  };

  return (
    <div>
      <h3>{frenchPackage.title}</h3>

      <button onClick={() => addToCart(frenchPackage)}>
        افزودن به سبد خرید
      </button>
    </div>
  );
}