"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import {
  FileCheck2,
  Check,
  MessageCircle,
  Mail,
  ArrowUpRight,
  Activity,
  Headphones,
} from "lucide-react";

/* ==========================================
   SHOP — ANIMATED RESEARCH CHART
========================================== */

function ShopVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Chart Card */}

      <div className="page-hero-float absolute top-5 left-[4%] w-[80%] -rotate-6">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white via-[#FCFDFF] to-[#F1F4FC] p-5 shadow-[0_5px_15px_rgba(15,23,42,0.035),0_20px_45px_-10px_rgba(55,76,120,0.12)]">
          {/* Card Heading */}

          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
            Collection Insights
          </p>

          <h3 className="mt-1.5 font-heading text-lg font-bold tracking-tight text-[#080F1B]">
            Research in motion.
          </h3>

          {/* Collection Badge */}

          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EEF9] px-3 py-1.5 text-[10px] font-semibold text-[#173D70]">
              <Activity size={12} className="text-[#3268A8]" />
              Explore Collection
            </span>

            <span className="text-[9px] text-[#64748B]">
              Illustrative chart
            </span>
          </div>

          {/* Animated Chart */}

          <svg
            viewBox="0 0 300 120"
            aria-hidden="true"
            className="mt-4 h-[100px] w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="shop-chart-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#94B8E8" stopOpacity="0.4" />

                <stop offset="100%" stopColor="#94B8E8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Chart Grid */}

            {[20, 45, 70, 95].map((y) => (
              <line
                key={y}
                x1="0"
                x2="300"
                y1={y}
                y2={y}
                stroke="#7399C9"
                strokeOpacity="0.18"
                strokeDasharray="4 5"
              />
            ))}

            {/* Gradient Area */}

            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5 L300 120 L0 120 Z"
              fill="url(#shop-chart-gradient)"
              className="page-chart-area"
            />

            {/* Animated Line */}

            <path
              d="M0 110 L40 87 L75 94 L115 58 L153 65 L190 32 L230 43 L270 12 L300 5"
              fill="none"
              stroke="#3268A8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className="page-chart-line"
            />

            {/* Chart Endpoint */}

            <circle
              cx="300"
              cy="5"
              r="4"
              fill="#24558F"
              className="page-chart-point"
            />
          </svg>

          {/* Footer */}

          <div className="mt-2 flex items-center gap-2 border-t border-[#E2E8F0] pt-3 text-[11px] font-medium text-muted">
            <Activity size={14} className="text-[#24558F]" />
            Research Collection
          </div>
        </div>
      </div>

      {/* Floating Product */}

      <div className="page-hero-product absolute right-[1%] bottom-2 z-20 h-[90%] w-[46%]">
        <div className="relative size-full rotate-12">
          <Image
            src="/prod-pngs/bpc.png"
            alt=""
            fill
            priority
            draggable={false}
            sizes="220px"
            className="object-contain drop-shadow-[0_18px_24px_rgba(35,55,95,0.15)]"
          />
        </div>
      </div>

      {/* Floating Research Label */}

      <div className="page-hero-float-reverse absolute right-0 bottom-6 z-30 flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(15,23,42,0.04),0_12px_30px_rgba(55,76,120,0.07)] backdrop-blur-md">
        <span className="size-2 shrink-0 rounded-full bg-[#5083C2]" />

        <span className="font-sans text-[10px] font-bold tracking-wider text-[#101D30] uppercase">
          Research Use Only
        </span>

        <ArrowUpRight size={14} className="text-[#24558F]" />
      </div>
    </div>
  );
}

/* ==========================================
   COA — ANIMATED LABORATORY REPORT
========================================== */

const reportRows = [
  "Compound Identification",
  "Analytical Method",
  "Purity Documentation",
  "Batch Information",
];

function CoaVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Document */}

      <div className="absolute top-4 left-[16%] h-[85%] w-[65%] rotate-12 rounded-[24px] border border-[#DCE5F3] bg-linear-to-br from-[#FAFBFF] to-[#E5EAF9] p-5 shadow-[0_8px_25px_rgba(55,76,120,0.07)]">
        <div className="h-2 w-24 rounded-full bg-[#94B8E8]/45" />

        <div className="mt-3 h-1.5 w-full rounded-full bg-[#7399C9]/15" />

        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#7399C9]/15" />
      </div>

      {/* Main Certificate */}

      <div className="page-hero-float absolute top-2 left-[8%] w-[72%] -rotate-6">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white via-[#FCFDFF] to-[#F1F4FC] p-5 shadow-[0_5px_15px_rgba(15,23,42,0.035),0_20px_45px_-10px_rgba(55,76,120,0.12)]">
          {/* Certificate Heading */}

          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EEF9] text-[#24558F]">
              <FileCheck2 size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#64748B] uppercase">
                Laboratory Report
              </p>

              <h3 className="mt-1 font-heading text-base font-bold tracking-tight text-[#080F1B]">
                Certificate of Analysis
              </h3>
            </div>
          </div>

          {/* Report Label */}

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#DCE6F3] bg-[#EEF4FC] px-3 py-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#5083C2]" />

            <span className="text-[10px] font-semibold text-[#24558F]">
              Sample report layout
            </span>
          </div>

          {/* Animated Report Rows */}

          <ul className="mt-2 divide-y divide-[#E8EDF4]">
            {reportRows.map((label, index) => (
              <li
                key={label}
                className="flex items-center justify-between gap-3 py-2"
              >
                <span className="font-sans text-[11px] font-medium text-[#34445C]">
                  {label}
                </span>

                <span
                  className="page-report-check flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#E5EEF9] text-[#24558F]"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <Check size={13} strokeWidth={2} />
                </span>
              </li>
            ))}
          </ul>

          {/* Report Footer */}

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3">
            <div className="space-y-1.5">
              <div className="h-1.5 w-20 rounded-full bg-[#94B8E8]/40" />

              <div className="h-1.5 w-12 rounded-full bg-[#7399C9]/20" />
            </div>

            <span className="text-[10px] font-medium text-muted">
              Research Documentation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   FAQ — ANIMATED CONVERSATION CARDS
========================================== */

function FaqVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Background Question Card */}

      <div className="page-hero-float-reverse absolute top-3 right-[3%] w-[82%] rotate-6">
        <div className="rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white to-[#EDF0FB] p-4 shadow-[0_8px_25px_rgba(55,76,120,0.07)]">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E5EEF9] text-[#24558F]">
              <MessageCircle size={23} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#64748B] uppercase">
                Research Questions
              </p>

              <p className="mt-1 font-heading text-sm font-bold text-[#080F1B]">
                How can we help?
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main FAQ Card */}

      <div className="page-hero-float absolute top-[27%] left-[2%] z-10 w-[85%] -rotate-3">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white via-[#FCFDFF] to-[#F1F4FC] p-5 shadow-[0_5px_15px_rgba(15,23,42,0.035),0_20px_45px_-10px_rgba(55,76,120,0.12)]">
          <p className="font-sans text-[10px] font-bold tracking-wider text-[#24558F] uppercase">
            Frequently Asked
          </p>

          {/* Question & Answer */}

          <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFE] p-3.5">
            <p className="font-heading text-[13px] font-semibold text-[#080F1B]">
              What does research use only mean?
            </p>

            <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
              Products intended exclusively for scientific and laboratory
              research.
            </p>
          </div>

          {/* Animated Typing Indicator */}

          <div className="mt-3 flex w-fit items-center gap-1.5 rounded-full bg-[#E5EEF9] px-3 py-2.5">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="page-typing-dot size-1.5 rounded-full bg-[#5083C2]"
                style={{ animationDelay: `${index * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Support Badge */}

      <div className="page-hero-float-reverse absolute right-0 bottom-3 z-20 flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white/95 px-4 py-3 shadow-[0_4px_12px_rgba(15,23,42,0.04),0_12px_30px_rgba(55,76,120,0.07)] backdrop-blur-md">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E5EEF9] text-[#24558F]">
          <Headphones size={17} strokeWidth={1.7} />
        </span>

        <span className="font-sans text-xs font-semibold text-[#101D30]">
          Research Support
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   CONTACT — FLOATING MESSAGE CARDS
========================================== */

function ContactVisual() {
  return (
    <div className="relative h-full w-full">
      {/* Main Contact Card */}

      <div className="page-hero-float absolute top-5 left-[4%] w-[85%] -rotate-6">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white via-[#FCFDFF] to-[#F1F4FC] p-5 shadow-[0_5px_15px_rgba(15,23,42,0.035),0_20px_45px_-10px_rgba(55,76,120,0.12)]">
          {/* Contact Heading */}

          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E5EEF9] text-[#24558F]">
              <Mail size={24} strokeWidth={1.5} />
            </span>

            <div>
              <p className="font-sans text-[11px] font-semibold tracking-widest text-[#64748B] uppercase">
                Get in Touch
              </p>

              <h3 className="mt-1 font-heading text-lg font-bold tracking-tight text-[#080F1B]">
                Let&apos;s Connect.
              </h3>
            </div>
          </div>

          {/* Contact Form Illustration */}

          <div aria-hidden="true" className="mt-5 space-y-3">
            <div className="flex h-9 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFE] px-3">
              <span className="h-1.5 w-[40%] rounded-full bg-[#94B8E8]/30" />
            </div>

            <div className="flex h-9 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFE] px-3">
              <span className="h-1.5 w-[55%] rounded-full bg-[#94B8E8]/30" />
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFE] p-3">
              <div className="h-1.5 w-[85%] rounded-full bg-[#94B8E8]/30" />

              <div className="h-1.5 w-[65%] rounded-full bg-[#94B8E8]/30" />

              <div className="h-1.5 w-[40%] rounded-full bg-[#94B8E8]/30" />
            </div>
          </div>

          {/* Decorative Submit Button */}

          <div
            aria-hidden="true"
            className="mt-4 flex h-7 w-24 items-center justify-center rounded-full bg-linear-to-br from-[#E5EEF9] to-[#CFDFF5]"
          >
            <span className="h-1.5 w-12 rounded-full bg-[#5083C2]/55" />
          </div>
        </div>
      </div>

      {/* Floating Support Card */}

      <div className="page-hero-float-reverse absolute right-0 bottom-5 z-20 flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white/95 p-3.5 shadow-[0_4px_12px_rgba(15,23,42,0.04),0_12px_30px_rgba(55,76,120,0.07)] backdrop-blur-md">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EEF9] text-[#24558F]">
          <MessageCircle size={20} strokeWidth={1.7} />
        </span>

        <div>
          <p className="font-heading text-xs font-bold text-[#080F1B]">
            Research Support
          </p>

          <p className="mt-1 flex items-center gap-1.5 font-sans text-[11px] text-muted">
            <span className="size-1.5 shrink-0 rounded-full bg-[#5083C2]" />
            We&apos;re here to help.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   VISUAL MAPPING
========================================== */

const HERO_VISUALS = {
  shop: ShopVisual,
  coa: CoaVisual,
  faq: FaqVisual,
  contact: ContactVisual,

  flask: ShopVisual,
  file: CoaVisual,
  headphones: ContactVisual,
  package: ShopVisual,
  snowflake: CoaVisual,
  cloud: FaqVisual,
};

/* ==========================================
   MAIN PAGE HERO
========================================== */

type HeroVisualKey = keyof typeof HERO_VISUALS;

interface PageHeroProps {
  title: ReactNode;
  highlight?: ReactNode;
  description?: ReactNode;
  features?: string[];
  icon?: HeroVisualKey;
  variant?: HeroVisualKey;
}

export default function PageHero({
  title,
  highlight,
  description,
  icon = "flask",
  variant,
}: PageHeroProps) {
  const Visual = HERO_VISUALS[variant || icon] || (() => null);

  return (
    <header className="relative isolate overflow-hidden bg-[linear-gradient(115deg,#F8FAFE_0%,#F3F6FD_38%,#F1F2FC_72%,#EFEDFA_100%)] pt-[calc(var(--header-offset,88px)+8px)]">
      {/* Main Content */}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-5 pt-4 pb-7 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:pt-0 lg:pb-3 xl:grid-cols-[minmax(0,1fr)_440px]">
        {/* Left Content */}

        <div className="mx-auto w-full min-w-0 text-center lg:mx-0 lg:text-left">
          {/* Heading */}

          <h1
            data-aos="fade-up"
            className="font-heading text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#080F1B]!"
          >
            {title}

            {highlight && (
              <>
                {" "}
                <span className="!">{highlight}</span>
              </>
            )}
          </h1>

          {/* Description */}

          {description && (
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-3 font-sans text-[14px] leading-relaxed font-medium tracking-[-0.015em] text-muted sm:text-[16px] lg:text-[17px]"
            >
              {description}
            </p>
          )}
        </div>

        {/* Animated Illustration */}

        <div
          aria-hidden="true"
          data-aos="fade-up"
          data-aos-delay="150"
          className="pointer-events-none relative hidden h-[340px] min-w-0 select-none lg:block xl:h-[350px]"
        >
          <div className="relative mx-auto h-full w-full max-w-[410px]">
            <Visual />
          </div>
        </div>
      </div>
    </header>
  );
}
