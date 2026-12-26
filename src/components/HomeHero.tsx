"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, ShieldCheck } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

type HeroFeature = {
  title: string;
  description: string;
  icon: string;
};

type HomeHeroProps = {
  heroFeatures: HeroFeature[];
  children?: ReactNode;
};

let aosInitialized = false;

export default function HomeHero({ heroFeatures }: HomeHeroProps) {
  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 0,
        mirror: false,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });

      aosInitialized = true;
    }

    const frame = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden bg-[#EEEAF6]"
      style={{
        paddingTop: "var(--header-offset, 128px)",
      }}
    >
      {/* ==========================================
        HERO BACKGROUND
    ========================================== */}

      {/* Desktop Banner */}

      <div className="pointer-events-none absolute inset-0 -z-20 hidden select-none lg:block">
        <Image
          src="/assets-d/hero-banner.png"
          alt="Pep Dept. research peptide vials displayed on a laboratory platform"
          fill
          priority
          quality={95}
          sizes="100vw"
          draggable={false}
          className="object-cover object-[center_35%]"
        />
      </div>

      {/* Desktop Readability */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,rgba(247,248,253,0.55)_0%,rgba(247,248,253,0.28)_30%,transparent_55%)] lg:block"
      />

      {/* Mobile & Tablet Banner */}

      <div className="pointer-events-none absolute inset-0 -z-20 select-none lg:hidden">
        <Image
          src="/assets-d/hero-mob.png"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          draggable={false}
          className="object-cover object-bottom"
        />
      </div>

      {/* Mobile Readability */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(248,249,253,0.55)_0%,rgba(248,249,253,0.25)_32%,transparent_58%)] lg:hidden"
      />
      {/* Soft White Fade — Top Right */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_65%_at_top_right,rgba(255,255,255,0.75)_0%,rgba(255,255,255,0.40)_35%,transparent_100%)]"
      />

      {/* ==========================================
        HERO CONTENT
    ========================================== */}

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 pt-7 pb-[95vw] sm:px-8 sm:pt-12 sm:pb-[78vw] lg:min-h-[max(600px,calc(100svh-var(--header-offset,128px)))] lg:px-12 lg:py-12 xl:px-20 xl:py-16 2xl:px-24">
        <div className="relative z-10 mx-auto w-full max-w-[580px] text-center lg:mx-0 lg:w-[46%] lg:max-w-[610px] lg:text-left">
          {/* ==========================================
            7X TESTING BADGE
        ========================================== */}

          <div data-aos="fade-up" data-aos-delay="50" className="mb-4 sm:mb-5">
            <Link
              href="/coa"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-[14px] border border-white/90 bg-white/65 px-3 py-2 shadow-[0_4px_16px_rgba(15,23,42,0.055),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl transition-all duration-300 hover:border-[#B8C8DE] hover:bg-white/85 hover:shadow-[0_6px_20px_rgba(15,23,42,0.10)] sm:gap-3.5 sm:rounded-[16px] sm:px-4 sm:py-2.5"
            >
              {/* Testing Number */}

              <span className="bg-linear-to-br from-[#3268A8] via-[#173D70] to-[#080F1B] bg-clip-text font-heading text-[27px] leading-none font-extrabold tracking-[-0.07em] text-transparent sm:text-[36px]">
                7X
              </span>

              {/* Separator */}

              <span
                aria-hidden="true"
                className="h-6 w-px bg-linear-to-b from-transparent via-[#94A9C7] to-transparent sm:h-8"
              />

              {/* Badge Content */}

              <div className="text-left">
                <span className="block font-heading text-[11px] leading-tight font-extrabold tracking-[0.13em] text-[#101D30] uppercase sm:text-[13px]">
                  Tested
                </span>

                <span className="mt-0.5 block font-sans text-[10px] leading-none font-medium text-[#526176] sm:mt-1 sm:text-[11px]">
                  Every Batch
                </span>
              </div>

              <ArrowUpRight
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="ml-0.5 size-[13px] text-[#24558F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:ml-1 sm:size-[15px]"
              />
            </Link>
          </div>

          {/* ==========================================
            HERO HEADING
        ========================================== */}

          <h1
            id="hero-heading"
            data-aos="fade-up"
            data-aos-delay="100"
            className="font-heading text-[clamp(2.65rem,9.5vw,4.5rem)] leading-[1.06] font-extrabold tracking-[-0.065em] text-[#080F1B]! lg:text-[clamp(3.4rem,5.2vw,5.25rem)]"
          >
            Precision in
            <br />
            Every <span>Detail.</span>
          </h1>

          {/* ==========================================
            DESCRIPTION
        ========================================== */}

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mx-auto mt-4 max-w-[470px] font-sans text-[15px] leading-[1.65] font-medium tracking-[-0.015em] text-[#46556B] sm:mt-5 sm:text-lg lg:mx-0 xl:text-[19px]"
          >
            <span className="sm:hidden">
              Research peptides with batch certificates you can verify.
            </span>

            <span className="hidden sm:inline">
              Discover our collection of research peptides, with clear product
              information and accessible batch certificates to support your
              laboratory research.
            </span>
          </p>

          {/* ==========================================
            CTA BUTTONS
        ========================================== */}

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-4 lg:justify-start"
          >
            {/* Primary Button */}

            <Link
              href="/shop"
              className="btn-primary max-sm:h-12! max-sm:pr-4! max-sm:pl-4! max-sm:text-[13px]! max-sm:before:hidden!"
            >
              Shop Peptides
              <ArrowUpRight
                size={20}
                strokeWidth={2}
                aria-hidden="true"
                className="max-sm:hidden!"
              />
            </Link>

            {/* Secondary Button */}

            <Link
              href="/coa"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#B8C8DE] bg-white/60 px-4 font-sans text-[13px] font-bold tracking-[-0.015em] whitespace-nowrap text-[#101D30] shadow-[0_3px_12px_rgba(15,23,42,0.035)] backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white hover:shadow-[0_6px_18px_rgba(8,15,27,0.14)] active:scale-95 motion-reduce:transform-none sm:h-14 sm:gap-2.5 sm:px-7 sm:text-base"
            >
              <FileCheck2
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:-rotate-6"
              />
              View COAs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
