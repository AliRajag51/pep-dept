"use client";

import Image from "next/image";
import { Plus, FlaskConical } from "lucide-react";
import { products } from "@/data/products";
import { formatCartMoney, useCart } from "@/context/CartContext";

export default function CartSuggestions() {
  const { items, addItem } = useCart();

  const inCart = new Set(items.map((item) => item.productId));

  const suggestions = products
    .filter((product) => product.active !== false && !inCart.has(product.id))
    .slice(0, 4);

  if (!suggestions.length) {
    return (
      <p className="px-2 text-center font-sans text-sm leading-relaxed text-[#75654b]">
        No additional products available.
      </p>
    );
  }

return (
  <div className="flex flex-col gap-3">
    {suggestions.map((product) => {
      const variant =
        product.variants?.[product.defaultVariant ?? 0] ||
        product.variants?.[0];

      if (!variant) return null;

      const available =
        variant.inStock !== false &&
        (variant.stock == null || variant.stock > 0);

      return (
        <article
          key={product.id}
          className="group relative overflow-hidden rounded-[20px] border border-[#E1E6F0] bg-linear-to-br from-white to-[#F7F8FE] p-2.5 shadow-[0_3px_10px_rgba(15,23,42,0.05)] transition-all duration-300 hover:border-[#B8C9E2] hover:shadow-[0_6px_18px_rgba(15,23,42,0.10)]"
        >
          {/* Product Information */}

          <div className="flex items-center gap-2.5">
            {/* Product Thumbnail */}

            <div className="relative size-[62px] shrink-0 overflow-hidden rounded-[14px] border border-[#E4E8F2] bg-[#EEF1FA]">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="62px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <FlaskConical
                    size={26}
                    strokeWidth={1.5}
                    className="text-[#6482AB]"
                  />
                </div>
              )}
            </div>

            {/* Product Details */}

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-[14px] leading-[1.3] font-extrabold tracking-[-0.035em] break-words text-[#080F1B]">
                {product.name}
              </h3>

              {/* Strength */}

              {variant.label && (
                <p className="mt-1 font-sans text-[12px] leading-tight font-medium text-[#64748B]">
                  {variant.label}
                </p>
              )}

              {/* Price */}

              <p className="mt-1 font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#173D70] tabular-nums">
                {formatCartMoney(variant.price)}
              </p>
            </div>
          </div>

          {/* Add to Cart */}

          <button
            type="button"
            disabled={!available}
            onClick={() => addItem(product, variant, 1)}
            aria-label={`Add ${product.name} to cart`}
            className="group/add mt-2.5 flex h-10 w-full items-center justify-between rounded-full bg-linear-to-r from-[#101D30] via-[#080F1B] to-[#030609] pr-1.5 pl-4 font-sans text-[13px] font-bold tracking-[-0.015em] text-white transition-all duration-300 enabled:hover:shadow-[0_4px_12px_rgba(8,15,27,0.20)] enabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="flex-1 text-center">
              {available ? "Add to Cart" : "Unavailable"}
            </span>

            {available && (
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#EEF1FA] text-[#080F1B] transition-colors duration-300 group-hover/add:bg-white">
                <Plus
                  size={16}
                  strokeWidth={2}
                  className="transition-transform duration-500 group-hover/add:rotate-180 motion-reduce:transform-none"
                />
              </span>
            )}
          </button>
        </article>
      );
    })}
  </div>
);
}
