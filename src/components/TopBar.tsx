"use client";

import Marquee from "react-fast-marquee";
import { BadgePercent } from "lucide-react";

const offers = [
  { quantity: "1 Vial", discount: "Standard" },
  { quantity: "3 Vials", discount: "1 Free" },
  { quantity: "6 Vials", discount: "2 Free" },
  { quantity: "9 Vials", discount: "3 Free" },
];

function OfferContent() {
  return (
    <div className="flex h-10 shrink-0 items-center gap-2.5 whitespace-nowrap px-4 xl:gap-3">
      {/* Main Message */}

      <div className="flex shrink-0 items-center gap-2 pr-2 sm:pr-4">
        <BadgePercent
          size={19}
          strokeWidth={1.8}
          className="shrink-0 text-[#E5C58E]"
          aria-hidden="true"
        />

        <span className="font-heading text-[14px] leading-none font-extrabold tracking-[-0.035em] text-[#FFF9EF] xl:text-[15px]">
          Buy More,{" "}
          <span className="bg-linear-to-r from-[#EAD1A7] via-[#F5DFB8] to-[#D4AB6A] bg-clip-text text-transparent">
            Save More
          </span>
        </span>
      </div>

      {/* Offer Pills */}

      {offers.map((offer) => (
        <div
          key={offer.quantity}
          className="group/offer relative isolate flex h-[29px] shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#E5C58E]/20 bg-linear-to-b from-white/8 to-white/3 px-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.04)] transition-all duration-500 ease-out hover:border-[#E5C58E]/40 hover:from-[#E5C58E]/15 hover:to-[#E5C58E]/5 sm:px-4"
        >
          {/* Smooth Hover Shine */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 -translate-x-[150%] -skew-x-12 bg-linear-to-r from-transparent via-[#F7DEB2]/10 to-transparent transition-transform duration-700 ease-out group-hover/offer:translate-x-[400%] motion-reduce:hidden"
          />

          {/* Quantity */}

          <span className="font-sans text-[13px] leading-none font-semibold tracking-[-0.015em] text-[#F0E7D9] transition-colors duration-300 group-hover/offer:text-white sm:text-[14px]">
            {offer.quantity}
          </span>

          {/* Separator */}

          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-[#E5C58E]/25"
          />

          {/* Offer */}

          <span
            className={`font-heading leading-none font-extrabold tracking-[-0.025em] transition-colors duration-300 ${
              offer.discount === "Standard"
                ? "text-[12px] text-[#C8BCA9] sm:text-[13px]"
                : "text-[14px] text-[#EAC993] group-hover/offer:text-[#FFF0D2] sm:text-[15px]"
            }`}
          >
            {offer.discount}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function TopBar() {
  return (
    <div className="relative isolate flex h-10 w-full shrink-0 items-center overflow-hidden bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)]">
      {/* Desktop */}

      <div className="mx-auto hidden h-full w-full max-w-7xl items-center justify-center lg:flex">
        <OfferContent />
      </div>

      {/* Mobile & Tablet */}

      <div className="flex h-full w-full items-center overflow-hidden lg:hidden">
        <div className="w-full [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:hidden">
          <Marquee
            speed={32}
            gradient={false}
            pauseOnHover
            pauseOnClick
            autoFill
            direction="left"
          >
            <OfferContent />
          </Marquee>
        </div>

        {/* Reduced Motion */}

        <div className="hidden h-full w-full items-center overflow-x-auto [scrollbar-width:none] motion-reduce:flex [&::-webkit-scrollbar]:hidden">
          <OfferContent />
        </div>
      </div>

      {/* Champagne Bottom Border */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#E5C58E]/40 to-transparent"
      />
    </div>
  );
}
