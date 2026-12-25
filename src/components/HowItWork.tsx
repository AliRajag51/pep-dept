"use client";

import { useEffect, useRef } from "react";
import {
  ShoppingBag,
  ClipboardCheck,
  PackageCheck,
  Truck,
  MapPinCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Place Order",
    description: "Quick, secure checkout.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "Order Confirmed",
    description: "Payment verified.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Secure Packaging",
    description: "Packed with care.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "Same-Day Dispatch",
    description: "Before 12 PM CT, Mon–Fri.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Track & Receive",
    description: "Track to your doorstep.",
    icon: MapPinCheck,
  },
];

export default function HowItWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLOListElement>(null);

  /* ==========================================
     JOURNEY ANIMATION
  ========================================== */

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const stage = journeyRef.current;

        if (!stage || !context.conditions?.motion) return;

        const desktop = context.conditions.desktop;

        const icons = stage.querySelectorAll(".journey-icon");
        const contents = stage.querySelectorAll(".journey-content");
        const lines = stage.querySelectorAll(".journey-line");
        const numbers = stage.querySelectorAll(".journey-number");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
            once: true,
          },
        });

        gsap.set(icons, {
          autoAlpha: 0,
          scale: 0.7,
          y: 12,
        });

        gsap.set(contents, {
          autoAlpha: 0,
          y: 15,
        });

        gsap.set(numbers, {
          autoAlpha: 0,
          scale: 0.5,
        });

        gsap.set(lines, {
          scaleX: desktop ? 0 : 1,
          scaleY: desktop ? 1 : 0,
          transformOrigin: desktop ? "left center" : "center top",
        });

        icons.forEach((icon, index) => {
          const timing = index * 0.32;

          timeline.to(
            icon,
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.55,
              ease: "back.out(1.5)",
            },
            timing
          );

          timeline.to(
            numbers[index],
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.35,
              ease: "back.out(1.8)",
            },
            timing + 0.15
          );

          timeline.to(
            contents[index],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              ease: "power3.out",
            },
            timing + 0.18
          );

          if (lines[index]) {
            timeline.to(
              lines[index],
              {
                scaleX: 1,
                scaleY: 1,
                duration: 0.45,
                ease: "power2.inOut",
              },
              timing + 0.2
            );
          }
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative isolate w-full overflow-hidden px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Header */}

        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-[#080F1B]!"
          >
            From Cart to <span className="!">Doorstep.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed tracking-[-0.015em] text-muted md:text-xl"
          >
            Five simple steps from checkout to delivery.
          </p>
        </header>

        {/* Order Journey */}

        <ol
          ref={journeyRef}
          className="relative mx-auto mt-8 grid max-w-[560px] grid-cols-1 gap-7 lg:mt-12 lg:max-w-none lg:grid-cols-5 lg:gap-6 xl:gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <li key={step.number} className="group relative flex min-w-0">
                {/* Connecting Line */}

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-1/2 z-10 flex h-7 w-px -translate-x-1/2 items-center justify-center lg:top-1/2 lg:left-full lg:h-px lg:w-6 lg:translate-x-0 lg:-translate-y-1/2 xl:w-8"
                  >
                    {/* Journey Line */}

                    <div className="absolute inset-0 overflow-hidden bg-[#D6E0EE]">
                      <div className="journey-line size-full bg-linear-to-b from-[#B8C9DF] via-[#6486B0] to-[#B8C9DF] lg:bg-linear-to-r" />
                    </div>

                    {/* Directional Arrow */}

                    <span className="relative z-10 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#DCE5F1] bg-[#F8FAFC] text-[#24558F] transition-all duration-300 group-hover:border-[#173D70] group-hover:bg-[#173D70] group-hover:text-white xl:size-6">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="rotate-90 lg:rotate-0"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                )}

                {/* Step Card */}

                <div className="relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] p-4 shadow-[0_3px_12px_rgba(15,23,42,0.035)] transition-all duration-500 ease-out group-hover:border-[#B8C8DE] group-hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] sm:gap-5 sm:p-5 lg:flex-col lg:items-center lg:gap-0 lg:rounded-[24px] lg:px-4 lg:py-7 lg:text-center xl:px-5 xl:py-8">
                  {/* Icon Container */}

                  <div className="journey-icon relative shrink-0">
                    <div className="flex size-[52px] items-center justify-center rounded-[16px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] shadow-[0_4px_12px_rgba(8,15,27,0.12)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_8px_20px_rgba(8,15,27,0.18)] motion-reduce:transform-none sm:size-[56px] lg:size-[62px] lg:rounded-[19px]">
                      <Icon
                        size={28}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="size-6 text-[#E2EDFF] transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none sm:size-7 lg:size-[29px]"
                      />
                    </div>
                  </div>

                  {/* Step Content */}

                  <div className="journey-content relative min-w-0 flex-1 lg:mt-5 lg:w-full">
                    <h3 className="pr-6 font-heading text-[17px] leading-tight font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover:text-primary sm:text-[18px] lg:pr-0 lg:text-[18px] xl:text-[20px]">
                      {step.title}
                    </h3>

                    <p className="mt-1.5 max-w-[340px] font-sans text-[14px] leading-[1.6] tracking-[-0.01em] text-muted sm:text-[15px] lg:mx-auto lg:mt-2 lg:max-w-[210px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
