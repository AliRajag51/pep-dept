"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${cartCount} items`}
      title="View Cart"
      className="group fixed right-5 bottom-5 z-50 flex size-13 cursor-pointer items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_6px_20px_rgba(8,15,27,0.22)] transition-all duration-500 hover:-translate-y-1 hover:border-[#42648F] hover:shadow-[0_10px_28px_rgba(8,15,27,0.30)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none sm:right-7 sm:bottom-7 sm:size-14 max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
    >
      {/* Animated Shopping Bag */}

      <span className="relative flex size-full items-center justify-center overflow-hidden rounded-full">
        <ShoppingBag
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
          className="absolute text-[#F8FAFC] transition-transform duration-500 motion-safe:group-hover:-translate-y-14"
        />

        <ShoppingBag
          size={24}
          strokeWidth={1.8}
          aria-hidden="true"
          className="absolute translate-y-14 text-[#B8D5FF] transition-transform duration-500 group-hover:translate-y-0 motion-reduce:hidden"
        />
      </span>

      {/* Cart Counter */}

      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-[23px] min-w-[23px] items-center justify-center rounded-full border border-[#CEDDF1] bg-linear-to-br from-white to-[#DCE9FA] px-1 font-sans text-[11px] leading-none font-extrabold text-[#080F1B] shadow-[0_2px_8px_rgba(15,23,42,0.15)] ring-2 ring-[#F8FAFC]">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </button>
  );
}
