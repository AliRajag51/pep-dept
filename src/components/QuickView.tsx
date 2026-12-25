"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { FlaskConical, Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [cartError, setCartError] = useState("");
  const titleId = useId();
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const variant = product.variants[selectedVariant];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const hasPrice = variant?.price != null;
  const unitPrice = hasPrice ? Number(variant.price) : 0;

  const bundleActive = Boolean(pack && packSize > 1 && quantity >= packSize);
  const discount = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discount) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const inStock = variant?.inStock !== false && stock > 0 && quantity <= stock;

  const canAdd =
    hasPrice && Number.isFinite(unitPrice) && unitPrice >= 0 && inStock;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  useEffect(() => {
    setQuantity(packSize);
  }, [selectedVariant, packSize]);

  const handleAddToCart = () => {
    if (!canAdd) return;

    try {
      setCartError("");

      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      onClose();
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

return (
  <div
    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080F1B]/45 p-3 backdrop-blur-[6px] sm:p-5"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="relative max-h-[92dvh] w-full max-w-[880px] overflow-y-auto rounded-[24px] border border-white/80 bg-white p-2.5 shadow-[0_25px_90px_rgba(8,15,27,0.24)] sm:rounded-[30px] sm:p-3"
    >
      {/* Close Button */}

      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="group absolute top-4 right-4 z-30 flex size-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 text-[#101D30] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:top-5 sm:right-5"
      >
        <X
          size={19}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:rotate-90"
        />
      </button>

      <div className="grid grid-cols-[105px_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:grid-cols-[145px_minmax(0,1fr)] md:grid-cols-[39%_minmax(0,1fr)] md:items-stretch md:gap-x-5 md:gap-y-0">
        {/* Product Image */}

        <div className="relative isolate aspect-square overflow-hidden rounded-[18px] bg-[#F1F4F8] md:row-span-2 md:aspect-auto md:min-h-[350px] md:rounded-[22px]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 640px) 105px, (max-width: 768px) 145px, 340px"
              className="object-cover object-center"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={60}
                strokeWidth={1.2}
                className="text-[#94A3B8]"
              />
            </div>
          )}

          {/* Research Label */}

          <div className="absolute inset-x-0 bottom-4 hidden justify-center md:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 py-2 font-sans text-xs font-semibold text-[#101D30] shadow-[0_3px_10px_rgba(15,23,42,0.06)] backdrop-blur-md">
              <FlaskConical
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-primary"
              />
              Research Use Only
            </span>
          </div>
        </div>

        {/* Product Heading */}

        <div className="min-w-0 self-center pr-9 md:self-end md:pt-3 md:pr-12">
          <h2
            id={titleId}
            className="font-heading text-[21px] leading-[1.15] font-extrabold tracking-[-0.045em] text-[#080F1B] sm:text-[26px] md:text-[30px]"
          >
            {product.name}
          </h2>

          <div className="mt-2 flex items-center gap-1.5 text-[#24558F] md:hidden">
            <FlaskConical size={14} strokeWidth={1.7} aria-hidden="true" />

            <span className="font-sans text-xs font-semibold">
              Research Use Only
            </span>
          </div>
        </div>

        {/* Product Options */}

        <div className="col-span-2 flex min-w-0 flex-col px-1.5 pb-1.5 md:col-span-1 md:px-0 md:pt-4 md:pr-3 md:pb-3">
          {/* Strength Selection */}

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-heading text-[15px] font-bold tracking-[-0.025em] text-[#101D30]">
              Strength
            </span>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-[22px] border border-[#E2E8F0] bg-[#F1F4F8] p-1">
              {product.variants.map((item, index) => {
                const selected = selectedVariant === index;

                const unavailable =
                  item.inStock === false ||
                  (item.stock != null && Number(item.stock) < 1);

                return (
                  <button
                    key={item.id || index}
                    type="button"
                    disabled={unavailable}
                    onClick={() => setSelectedVariant(index)}
                    aria-pressed={selected}
                    className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full px-4 font-sans text-[14px] leading-none font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selected
                        ? "bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_2px_5px_rgba(8,15,27,0.14)]"
                        : "text-[#526176] hover:bg-white hover:text-[#080F1B] hover:shadow-sm"
                    } disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Divider */}

          <div className="my-4 h-px w-full bg-linear-to-r from-[#D6E0EE] via-[#E2E8F0] to-transparent" />

          {/* Bundle Heading */}

          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#080F1B]">
              Bundle &amp; Save
            </h3>
          </div>

          {/* Bundle Options */}

          <div className="grid grid-cols-2 gap-2.5">
            {PACK_OPTIONS.map((item) => {
              const selected = selectedPack === item.quantity;

              const unavailable =
                variant?.inStock === false || item.quantity > stock;

              const bottleCount = Math.min(item.quantity, 7);

              const bottlePositions = [
                { x: 0, y: 0, z: 8 },
                { x: -9, y: 2, z: 7 },
                { x: 9, y: 2, z: 7 },
                { x: -17, y: 4, z: 6 },
                { x: 17, y: 4, z: 6 },
                { x: -24, y: 6, z: 5 },
                { x: 24, y: 6, z: 5 },
              ];

              const positions = bottlePositions.slice(0, bottleCount);

              const discountedUnitPrice =
                Math.round(
                  ((unitPrice * (item.quantity - item.freeQuantity)) /
                    item.quantity) *
                    100
                ) / 100;

              return (
                <button
                  key={item.quantity}
                  type="button"
                  disabled={unavailable}
                  aria-pressed={selected}
                  onClick={() => setSelectedPack(item.quantity)}
                  className={`group relative flex min-w-0 items-center gap-2 overflow-hidden rounded-[17px] border p-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 sm:gap-3 sm:p-3.5 ${
                    selected
                      ? "border-[#24558F] bg-linear-to-br from-[#F1F6FD] to-[#DCE9FA] shadow-[0_3px_12px_rgba(36,85,143,0.09)]"
                      : "border-[#E2E8F0] bg-[#F8FAFC] enabled:hover:border-[#A9BEDB] enabled:hover:bg-[#EEF4FC]"
                  }`}
                >
                  {/* Selection Indicator */}

                  <span
                    aria-hidden="true"
                    className={`absolute top-2 right-2 z-20 flex size-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                      selected
                        ? "border-[#173D70] bg-white"
                        : "border-[#CBD5E1] bg-white/80"
                    }`}
                  >
                    <span
                      className={`size-2 rounded-full bg-[#101D30] transition-transform duration-300 ${
                        selected ? "scale-100" : "scale-0"
                      }`}
                    />
                  </span>

                  {/* Vial Composition */}

                  <span className="relative hidden h-14 w-[64px] shrink-0 items-center justify-center transition-transform duration-500 ease-out group-enabled:group-hover:-translate-y-1 motion-reduce:transform-none min-[380px]:flex sm:w-[82px]">
                    {positions.map((position, index) => (
                      <span
                        key={index}
                        className="absolute h-[62px] w-[32px] sm:h-[68px] sm:w-[36px]"
                        style={{
                          left: `calc(50% + ${position.x * 0.85}px)`,
                          bottom: `${position.y}px`,
                          transform: "translateX(-50%)",
                          zIndex: position.z,
                        }}
                      >
                        <Image
                          src="/assets-d/pack.png"
                          alt=""
                          fill
                          sizes="36px"
                          className="object-contain object-bottom drop-shadow-sm"
                        />
                      </span>
                    ))}
                  </span>

                  {/* Pack Details */}

                  <span className="flex min-w-0 flex-col items-start">
                    {/* Pack Label */}

                    <span className="pr-3 font-heading text-[14px] leading-tight font-extrabold tracking-[-0.035em] whitespace-nowrap text-[#080F1B] sm:text-[16px]">
                      {item.label}
                    </span>

                    {/* Discounted Unit Price */}

                    <span className="mt-1.5 font-sans text-[12px] leading-tight font-medium text-muted sm:text-[13px]">
                      {hasPrice ? (
                        <>
                          <strong className="font-bold text-[#173D70] tabular-nums">
                            {formatMoney(discountedUnitPrice)}
                          </strong>{" "}
                          each
                        </>
                      ) : (
                        "Price pending"
                      )}
                    </span>

                    {/* Free Vials Badge */}

                    <span className="mt-2 inline-flex items-center justify-center rounded-md bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-2 py-1 font-sans text-[11px] leading-none font-semibold whitespace-nowrap text-white shadow-[0_2px_5px_rgba(8,15,27,0.08)] transition-all duration-300 sm:px-2.5 sm:text-[12px]">
                      {item.freeQuantity > 0
                        ? `${item.freeQuantity} Free`
                        : "Standard"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Purchase Controls */}

          <div className="mt-auto pt-5">
            <div className="flex w-full min-w-0 items-center gap-2.5">
              {/* Quantity Selector */}

              <div className="flex h-12 shrink-0 items-center rounded-full border border-[#DCE3ED] bg-[#F1F4F8] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#101D30] transition-all duration-300 enabled:hover:bg-[#101D30] enabled:hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                >
                  <Minus size={17} strokeWidth={2} aria-hidden="true" />
                </button>

                <span className="w-6 text-center font-sans text-base font-bold text-[#080F1B] tabular-nums sm:w-8">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                  disabled={variant?.inStock === false || quantity >= stock}
                  aria-label="Increase quantity"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#101D30] transition-all duration-300 enabled:hover:bg-[#101D30] enabled:hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                >
                  <Plus size={17} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Add to Cart */}

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!canAdd}
                className="btn-primary h-12! min-w-0 flex-1 gap-2! px-2! text-[14px]! sm:gap-3! sm:px-4! sm:text-[15px]!"
              >
                {!inStock ? (
                  "Out of Stock"
                ) : !hasPrice ? (
                  "Unavailable"
                ) : (
                  <>
                    <span>Add to Cart</span>

                    <span
                      aria-hidden="true"
                      className="h-4 w-px shrink-0 bg-white/25"
                    />

                    <span className="font-bold tabular-nums">
                      {formatMoney(totalPrice)}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Cart Error */}

            {cartError && (
              <p role="alert" className="mt-2 font-sans text-sm text-red-600">
                {cartError}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  </div>
);
}
