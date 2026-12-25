"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Eye, FlaskConical } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const formatPrice = (price: number) => {
  if (price == null || !Number.isFinite(Number(price))) {
    return null;
  }

  return usd.format(Number(price));
};

function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );

  const [error, setError] = useState("");

  const variants = product.variants ?? [];
  const variant = variants[selectedVariant];

  const inStock =
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));

  return (
    <article className="group @container relative flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.035)] transition-[translate,border-color] duration-200 ease-out motion-safe:hover:-translate-y-1 hover:border-[#B8C8DE] sm:rounded-[28px]">
      {/* Product Image */}

      <div className="relative isolate aspect-square overflow-hidden rounded-t-[21px] bg-[#F1F4F8] sm:rounded-t-[27px]">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 block rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.045]"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={48}
                strokeWidth={1.2}
                className="text-[#94A3B8]"
              />
            </div>
          )}
        </Link>

        {/* View COA */}

        <Link
          href="/coa"
          aria-label="View COA"
          className="group/coa absolute top-2 left-2 z-20 inline-flex h-6 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/95 px-2 font-sans text-[9px] leading-none font-semibold whitespace-nowrap text-[#101D30] shadow-sm transition-colors duration-150 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white sm:top-3 sm:left-3 sm:h-7 sm:px-2.5 sm:text-[11px]"
        >
          View COA
        </Link>

        {/* Quick View */}

        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          aria-label={`Quick view ${product.name}`}
          className="group/eye absolute top-2.5 right-2.5 z-20 flex size-8 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#101D30] shadow-[0_3px_10px_rgba(15,23,42,0.08)] transition-[scale,color,background-color,border-color] duration-150 hover:scale-105 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:top-3.5 sm:right-3.5 sm:size-10"
        >
          <Eye
            size={18}
            strokeWidth={1.8}
            className="transition-transform duration-150 motion-safe:group-hover/eye:scale-110"
          />
        </button>
      </div>

      {/* All Product Variations */}

      <div className="relative z-10 -mt-4 flex min-h-8 justify-center px-2 sm:-mt-[18px] sm:min-h-9">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-0.5 rounded-[20px] border border-[#E2E8F0] bg-white p-[3px] shadow-[0_3px_10px_rgba(15,23,42,0.08)]">
          {variants.map((item, index) => {
            const selected = variants.length === 1 || selectedVariant === index;

            const unavailable =
              item.inStock === false ||
              (item.stock != null && Number(item.stock) < 1);

            return (
              <button
                key={item.id}
                type="button"
                disabled={unavailable}
                onClick={() => {
                  setSelectedVariant(index);
                  setError("");
                }}
                aria-pressed={selected}
                title={item.label}
                className={`inline-flex h-[26px] shrink-0 items-center justify-center rounded-full px-2 font-sans text-[12px] leading-none font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary sm:h-7 sm:px-3 sm:text-[13px] ${
                  selected
                    ? "bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_2px_5px_rgba(8,15,27,0.16)]"
                    : "text-[#526176] hover:bg-[#EEF2F7] hover:text-[#101D30]"
                } ${
                  unavailable
                    ? "cursor-not-allowed opacity-40"
                    : "cursor-pointer"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Information */}

      <div className="flex min-w-0 flex-1 flex-col px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-4">
        {/* Product Name */}

        <Link
          href={`/products/${product.slug}`}
          className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <h3 className="font-heading text-[16px] leading-[1.3] font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-150 hover:text-[#24558F] sm:text-[20px] xl:text-[21px]">
            {product.name}
          </h3>
        </Link>

        {/* Price & Add to Cart */}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5 sm:pt-3">
          {/* Pricing */}

          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-heading text-[19px] leading-tight font-extrabold tracking-[-0.04em] text-[#101D30] tabular-nums sm:text-[23px]">
              {hasPrice ? formatPrice(variant.price) : "Price pending"}
            </span>

            {hasPrice &&
              variant.compareAt != null &&
              Number(variant.compareAt) > Number(variant.price) && (
                <span className="font-sans text-[12px] leading-none font-medium text-[#64748B] line-through decoration-[#94A3B8] tabular-nums sm:text-[14px]">
                  {formatPrice(variant.compareAt)}
                </span>
              )}
          </div>

          {/* Expanding Add to Cart */}

          <CartAction
            product={product}
            selectedVariant={selectedVariant}
            inStock={inStock}
            hasPrice={hasPrice}
            setError={setError}
          />
        </div>

        {/* Availability */}

        {(!inStock || !hasPrice) && (
          <p className="mt-2 font-sans text-sm font-semibold text-muted">
            {!inStock ? "Out of Stock" : "Unavailable"}
          </p>
        )}

        {/* Error Message */}

        {error && (
          <p role="alert" className="mt-2 font-sans text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    </article>
  );
}

// Keep cart context updates separate from the image, price and variant list.
function CartAction({
  product,
  selectedVariant,
  inStock,
  hasPrice,
  setError,
}: {
  product: Product;
  selectedVariant: number;
  inStock: boolean;
  hasPrice: boolean;
  setError: (message: string) => void;
}) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const variant = product.variants?.[selectedVariant];
  const canAdd = Boolean(variant && inStock && hasPrice);

  const handleAddToCart = async () => {
    if (!variant || !canAdd || adding) return;

    try {
      setAdding(true);
      setError("");

      await addItem(product, variant, 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add to cart.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="flex min-w-10 flex-1 justify-end sm:min-w-12">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!canAdd || adding}
        aria-label={
          !inStock
            ? `${product.name} is out of stock`
            : !hasPrice
              ? `${product.name} is unavailable`
              : `Add ${product.name} to cart`
        }
        title={
          !inStock ? "Out of Stock" : !hasPrice ? "Unavailable" : "Add to Cart"
        }
        className="group/cart relative inline-flex h-10 max-w-full items-center justify-end overflow-hidden rounded-full bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white [--cart-size:2.5rem] sm:[--cart-size:3rem] @min-[290px]:[clip-path:inset(0_0_0_calc(100%_-_var(--cart-size))_round_999px)] @min-[290px]:hover:[clip-path:inset(0_0_0_0_round_999px)] @min-[290px]:focus-visible:[clip-path:inset(0_0_0_0_round_999px)] transition-[clip-path,scale] duration-200 ease-out motion-reduce:transition-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:h-12"
      >
        {/* Expanding Label */}

        <span className="hidden min-w-0 truncate pl-4 font-sans text-sm font-bold opacity-0 transition-opacity duration-150 group-hover/cart:opacity-100 group-focus-visible/cart:opacity-100 motion-reduce:transition-none @min-[290px]:block">
          {adding
            ? "Adding..."
            : !inStock
              ? "Out of Stock"
              : !hasPrice
                ? "Unavailable"
                : "Add to Cart"}
        </span>

        {/* Plus Icon */}

        <span className="flex size-10 shrink-0 items-center justify-center sm:size-12">
          {adding ? (
            <span
              aria-hidden="true"
              className="size-5 animate-spin rounded-full border-2 border-white/25 border-t-white"
            />
          ) : (
            <Plus
              size={23}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-200 motion-safe:group-hover/cart:rotate-180"
            />
          )}
        </span>
      </button>
    </div>
  );
}

export default memo(ProductCard);
