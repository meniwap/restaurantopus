"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/menu" className="flex items-center gap-2">
          <span className="text-2xl">🍽️</span>
          <span className="font-bold text-lg text-stone-900">La Cucina</span>
        </Link>

        <Link
          href="/cart"
          className="relative flex items-center gap-1 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200 transition-colors"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-5.98.286h11.356m-9.3-3.036h13.17a1.5 1.5 0 001.434-1.065l1.797-6.137a.75.75 0 00-.721-.963H5.606m1.894 8.165L5.606 5.272M7.5 14.25L5.606 5.272m1.894 8.978a3 3 0 105.98 0m-5.98 0h5.98m4.072 0a3 3 0 105.978 0m-5.978 0h5.978"
            />
          </svg>
          <span>עגלה</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
