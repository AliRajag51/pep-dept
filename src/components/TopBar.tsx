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
          className="shrink-0 text-[#A9C8F5]"
          aria-hidden="true"
        />

        <span className="font-heading text-[14px] leading-none font-extrabold tracking-[-0.035em] text-white xl:text-[15px]">
          Buy More,{" "}
          <span className="bg-linear-to-r from-[#B8D5FF] via-[#E1EDFF] to-[#A5C7FA] bg-clip-text text-transparent">
            Save More
          </span>
        </span>
      </div>

      {/* Offer Pills */}

      {offers.map((offer) => (
        <div
          key={offer.quantity}
          className="group/offer relative isolate flex h-[29px] shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B8D5FF]/20 bg-linear-to-b from-white/10 to-white/4 px-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] transition-all duration-500 ease-out hover:border-[#B8D5FF]/40 hover:from-[#B8D5FF]/20 hover:to-[#B8D5FF]/8 sm:px-4"
        >
          {/* Smooth Hover Shine */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 -translate-x-[150%] -skew-x-12 bg-linear-to-r from-transparent via-white/12 to-transparent transition-transform duration-700 ease-out group-hover/offer:translate-x-[400%] motion-reduce:hidden"
          />

          {/* Quantity */}

          <span className="font-sans text-[13px] leading-none font-semibold tracking-[-0.015em] text-[#E2E8F0] transition-colors duration-300 group-hover/offer:text-white sm:text-[14px]">
            {offer.quantity}
          </span>

          {/* Separator */}

          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-[#B8D5FF]/25"
          />

          {/* Offer */}

          <span
            className={`font-heading leading-none font-extrabold tracking-[-0.025em] transition-colors duration-300 ${
              offer.discount === "Standard"
                ? "text-[12px] text-[#B4C2D6] sm:text-[13px]"
                : "text-[14px] text-[#B8D5FF] group-hover/offer:text-[#E1EDFF] sm:text-[15px]"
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
    <div className="relative isolate flex h-10 w-full shrink-0 items-center overflow-hidden bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)]">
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

      {/* Subtle Blue Bottom Border */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#B8D5FF]/35 to-transparent"
      />
    </div>
  );
}
