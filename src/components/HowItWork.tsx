"use client";

import { useLayoutEffect, useRef } from "react";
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
     GSAP SCROLL ANIMATION
  ========================================== */

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const journey = journeyRef.current;

    if (!section || !journey) return;

    const mm = gsap.matchMedia();

    const revealedSteps = new Set<number>();
    let headingRevealed = false;

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop, motion } = context.conditions!;

        if (!motion) return;

        const heading = section.querySelector(".journey-heading");
        const description = section.querySelector(".journey-description");

        const items = gsap.utils.toArray<HTMLElement>(".journey-step", journey);

        /* ==========================================
           SECTION HEADING
        ========================================== */

        if (heading && description && !headingRevealed) {
          gsap.from([heading, description], {
            autoAlpha: 0,
            y: 28,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",

            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
              onEnter: () => {
                headingRevealed = true;
              },
            },
          });
        }

        /* ==========================================
           INDIVIDUAL STEP ANIMATION
        ========================================== */

        const animateStep = (
          timeline: gsap.core.Timeline,
          item: HTMLElement,
          position: number
        ) => {
          const card = item.querySelector(".journey-card");
          const icon = item.querySelector(".journey-icon");
          const content = item.querySelector(".journey-content");
          const line = item.querySelector(".journey-line");
          const arrow = item.querySelector(".journey-arrow");

          if (!card || !icon || !content) return;

          /* Card Entrance */

          timeline.from(
            card,
            {
              autoAlpha: 0,
              y: desktop ? 35 : 24,
              scale: 0.96,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            position
          );

          /* Icon Entrance */

          timeline.from(
            icon,
            {
              autoAlpha: 0,
              scale: 0.65,
              y: 8,
              duration: 0.5,
              ease: "back.out(1.5)",
              clearProps: "transform,opacity,visibility",
            },
            position + 0.12
          );

          /* Content Entrance */

          timeline.from(
            content,
            {
              autoAlpha: 0,
              y: 14,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            position + 0.18
          );

          /* Connecting Line */

          if (line) {
            timeline.from(
              line,
              {
                scaleX: desktop ? 0 : 1,
                scaleY: desktop ? 1 : 0,
                transformOrigin: desktop ? "left center" : "center top",
                duration: 0.35,
                ease: "power2.inOut",
                clearProps: "transform,transformOrigin",
              },
              position + 0.32
            );
          }

          /* Directional Arrow */

          if (arrow) {
            timeline.from(
              arrow,
              {
                autoAlpha: 0,
                scale: 0.4,
                duration: 0.38,
                ease: "back.out(1.8)",
                clearProps: "transform,opacity,visibility",
              },
              position + 0.44
            );
          }
        };

        /* ==========================================
           DESKTOP — SEQUENTIAL JOURNEY
        ========================================== */

        if (desktop) {
          const pendingItems = items.filter(
            (_, index) => !revealedSteps.has(index)
          );

          if (!pendingItems.length) return;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: journey,
              start: "top 82%",
              once: true,
              onEnter: () => {
                items.forEach((_, index) => revealedSteps.add(index));
              },
            },
          });

          pendingItems.forEach((item, index) => {
            animateStep(timeline, item, index * 0.38);
          });
        }

        /* ==========================================
           MOBILE — INDIVIDUAL SCROLL REVEAL
        ========================================== */
        /* ==========================================
   MOBILE — SLOW SEQUENTIAL SCROLL REVEAL
========================================== */
        else {
          const queue: gsap.core.Timeline[] = [];
          let isAnimating = false;

          const playNext = () => {
            if (isAnimating || !queue.length) return;

            const nextTimeline = queue.shift();

            if (!nextTimeline) return;

            isAnimating = true;

            nextTimeline.eventCallback("onComplete", () => {
              isAnimating = false;
              playNext();
            });

            nextTimeline.play();
          };

          items.forEach((item, index) => {
            if (revealedSteps.has(index)) return;

            const timeline = gsap.timeline({
              paused: true,
            });

            animateStep(timeline, item, 0);

            // Slower and smoother mobile animation
            timeline.timeScale(0.90);

            ScrollTrigger.create({
              trigger: item,
              start: "top 82%",
              once: true,

              onEnter: () => {
                if (revealedSteps.has(index)) return;

                revealedSteps.add(index);

                queue.push(timeline);

                playNext();
              },
            });
          });
        }
      },
      section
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
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="how-it-works-heading"
            className="journey-heading section-heading tracking-[-0.055em] text-[#080F1B]!"
          >
            From Cart to <span>Doorstep.</span>
          </h2>

          <p className="journey-description mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed tracking-[-0.015em] text-muted md:text-xl">
            Five simple steps from checkout to delivery.
          </p>
        </header>

        {/* ==========================================
            ORDER JOURNEY
        ========================================== */}

        <ol
          ref={journeyRef}
          className="relative mx-auto mt-8 grid max-w-[560px] grid-cols-1 gap-7 lg:mt-12 lg:max-w-none lg:grid-cols-5 lg:gap-6 xl:gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <li
                key={step.number}
                className="journey-step group relative flex min-w-0"
              >
                {/* ==========================================
                    CONNECTING LINE
                ========================================== */}

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-1/2 z-10 flex h-7 w-px -translate-x-1/2 items-center justify-center lg:top-1/2 lg:left-full lg:h-px lg:w-6 lg:translate-x-0 lg:-translate-y-1/2 xl:w-8"
                  >
                    {/* Animated Line */}

                    <div className="absolute inset-0 overflow-hidden">
                      <div className="journey-line size-full bg-linear-to-b from-[#B8C9DF] via-[#6486B0] to-[#B8C9DF] lg:bg-linear-to-r" />
                    </div>

                    {/* Animated Directional Arrow */}

                    <div className="journey-arrow relative z-10 shrink-0">
                      <span className="flex size-5 items-center justify-center rounded-full border border-[#DCE5F1] bg-[#F8FAFC] text-[#24558F] transition-colors duration-300 group-hover:border-[#173D70] group-hover:bg-[#173D70] group-hover:text-white xl:size-6">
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
                  </div>
                )}

                {/* ==========================================
                    STEP CARD
                ========================================== */}

                <div className="journey-card relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] p-4 shadow-[0_3px_12px_rgba(15,23,42,0.035)] transition-[border-color,box-shadow] duration-300 ease-out group-hover:border-[#B8C8DE] group-hover:shadow-[0_10px_28px_rgba(15,23,42,0.09)] sm:gap-5 sm:p-5 lg:flex-col lg:items-center lg:gap-0 lg:rounded-[24px] lg:px-4 lg:py-7 lg:text-center xl:px-5 xl:py-8">
                  {/* Icon Container */}

                  <div className="journey-icon relative shrink-0">
                    <div className="flex size-[52px] items-center justify-center rounded-[16px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] shadow-[0_4px_12px_rgba(8,15,27,0.12)] transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 sm:size-[56px] lg:size-[62px] lg:rounded-[19px]">
                      <Icon
                        size={28}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="size-6 text-[#E2EDFF] transition-transform duration-300 motion-safe:group-hover:scale-110 sm:size-7 lg:size-[29px]"
                      />
                    </div>
                  </div>

                  {/* Step Content */}

                  <div className="journey-content relative min-w-0 flex-1 lg:mt-5 lg:w-full">
                    <h3 className="pr-6 font-heading text-[17px] leading-tight font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover:text-[#24558F] sm:text-[18px] lg:pr-0 lg:text-[18px] xl:text-[20px]">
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
