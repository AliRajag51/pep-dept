"use client";

import { Truck, Check } from "lucide-react";
import { CART_SETTINGS, formatCartMoney, useCart } from "@/context/CartContext";

export default function FreeShippingProgress({ compact = false }) {
  const { remaining, freeShippingProgress, qualifiesForFreeShipping } =
    useCart();

  const progress = Math.max(0, Math.min(100, freeShippingProgress));

  const percentage = qualifiesForFreeShipping ? 100 : progress;

return (
  <div
    className={`relative isolate overflow-hidden rounded-[20px] border transition-colors duration-500 ${
      qualifiesForFreeShipping
        ? "border-[#C5D5EA] bg-linear-to-br from-[#F0F5FF] to-[#E6ECFA]"
        : "border-[#E1E6F0] bg-linear-to-br from-[#FCFDFF] via-[#F6F8FE] to-[#EEF0FA]"
    } ${compact ? "p-4" : "p-5 sm:p-6"}`}
  >
    {/* ==========================================
        SHIPPING MESSAGE
    ========================================== */}

    <div className="flex items-center justify-between gap-3">
      <p
        aria-live="polite"
        className={`font-sans leading-[1.5] font-medium tracking-[-0.01em] text-[#394960] ${
          compact ? "text-[14px]" : "text-[15px] sm:text-base"
        }`}
      >
        {qualifiesForFreeShipping ? (
          <span className="font-heading font-extrabold tracking-[-0.025em] text-[#173D70]">
            Free shipping unlocked!
          </span>
        ) : (
          <>
            Add{" "}
            <strong className="font-heading font-extrabold text-[#24558F] tabular-nums">
              {formatCartMoney(remaining)}
            </strong>{" "}
            more for{" "}
            <strong className="font-bold text-[#080F1B]">free shipping.</strong>
          </>
        )}
      </p>

      {/* Percentage */}

      <span className="shrink-0 font-heading text-[15px] font-extrabold tracking-[-0.035em] text-[#173D70] tabular-nums">
        {Math.round(percentage)}%
      </span>
    </div>

    {/* ==========================================
        ANIMATED SHIPPING PROGRESS
    ========================================== */}

    <div
      role="progressbar"
      aria-label="Free shipping progress"
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`relative flex items-center ${
        compact ? "my-2 h-9" : "my-3 h-10"
      }`}
    >
      {/* Progress Track */}

      <div className="relative h-[7px] w-full overflow-hidden rounded-full bg-[#DDE4F0] shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]">
        {/* Progress Fill */}

        <div
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-[#080F1B] via-[#173D70] to-[#3268A8] transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      {/* Moving Truck */}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 ${
          compact ? "right-9 left-0" : "right-10 left-0"
        }`}
      >
        <div
          className={`absolute top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full shadow-[0_3px_10px_rgba(8,15,27,0.18)] transition-[left,background-color] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            compact ? "size-9" : "size-10"
          } ${
            qualifiesForFreeShipping
              ? "bg-linear-to-br from-[#173D70] to-[#080F1B]"
              : "bg-linear-to-br from-[#101D30] via-[#080F1B] to-[#030609]"
          }`}
          style={{
            left: `${percentage}%`,
          }}
        >
          {/* Truck Icon */}

          <Truck
            size={compact ? 18 : 20}
            strokeWidth={1.9}
            className={`absolute text-white transition-all duration-500 motion-reduce:transition-none ${
              qualifiesForFreeShipping
                ? "scale-50 -rotate-45 opacity-0"
                : "scale-100 rotate-0 opacity-100"
            }`}
          />

          {/* Success Icon */}

          <Check
            size={compact ? 19 : 22}
            strokeWidth={2.8}
            className={`absolute text-white transition-all duration-500 motion-reduce:transition-none ${
              qualifiesForFreeShipping
                ? "scale-100 rotate-0 opacity-100"
                : "scale-50 rotate-45 opacity-0"
            }`}
          />
        </div>
      </div>
    </div>

    {/* ==========================================
        SHIPPING DETAILS
    ========================================== */}

    <div className="flex flex-wrap items-center justify-between gap-1.5">
      <p
        className={`font-sans font-medium text-[#526176] ${
          compact ? "text-[12px]" : "text-[13px]"
        }`}
      >
        Free shipping over{" "}
        <strong className="font-bold text-[#101D30]">
          {formatCartMoney(CART_SETTINGS.freeShippingThreshold)}
        </strong>
      </p>

      <span
        className={`font-sans font-medium text-[#64748B] ${
          compact ? "text-[12px]" : "text-[13px]"
        }`}
      >
        Before taxes
      </span>
    </div>
  </div>
);
}
