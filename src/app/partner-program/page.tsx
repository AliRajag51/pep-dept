"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  FlaskConical,
  Handshake,
  Link2,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

const rates = [
  {
    name: "First order",
    rate: 20,
    description:
      "Earn on the first qualifying order each new researcher places through your link.",
  },
  {
    name: "Recurring",
    rate: 10,
    description:
      "Earn on qualifying reorders while the customer’s referral stays active.",
  },
];

const steps = [
  {
    icon: ClipboardList,
    title: "Apply",
    text: "Tell Pep Dept. about your work and the researchers you reach.",
  },
  {
    icon: Link2,
    title: "Refer",
    text: "Share your approved link with qualified researchers and laboratories.",
  },
  {
    icon: BarChart3,
    title: "Earn commission",
    text: "Eligible orders credited to your link earn the applicable rate.",
  },
  {
    icon: Wallet,
    title: "Get paid",
    text: "Approved commissions follow the payout schedule in your agreement.",
  },
];

const reasons = [
  {
    icon: FlaskConical,
    title: "Research-focused products",
    text: "Give labs a clear starting point with product specifications and research-use information.",
  },
  {
    icon: Link2,
    title: "One link to share",
    text: "Use your approved referral link when introducing colleagues or laboratories to Pep Dept.",
  },
  {
    icon: BarChart3,
    title: "Referral tracking",
    text: "Once your dashboard is connected, you can review which orders were credited to you.",
  },
];

const benefits = [
  {
    icon: FileCheck2,
    title: "Batch documentation",
    text: "Researchers can match vial lots to available Certificates of Analysis.",
  },
  {
    icon: ShieldCheck,
    title: "Research standards",
    text: "Product information explains intended use and available analytical methods.",
  },
  {
    icon: PackageCheck,
    title: "Reliable fulfillment",
    text: "Careful packaging helps protect research materials during transit.",
  },
  {
    icon: CalendarDays,
    title: "30-day referral window",
    text: "Eligible purchases can be attributed to your link for 30 days, subject to final terms.",
  },
  {
    icon: RefreshCw,
    title: "Recurring commission",
    text: "Qualifying reorders can keep earning commission while the referral is active.",
  },
  {
    icon: Handshake,
    title: "Simple application",
    text: "Start your application by contacting our team with a brief introduction.",
  },
];

const questions = [
  {
    q: "What are research compounds?",
    a: "Our research peptides are short chains of amino acids supplied for laboratory, analytical and in vitro research only. They are not intended for human or veterinary use.",
  },
  {
    q: "How should the compounds be stored?",
    a: "Storage requirements vary by compound and formulation. Follow the label and product documentation. If instructions are missing, contact us with the product name and lot number.",
  },
  {
    q: "How long does shipping take?",
    a: "Delivery time depends on the shipping option selected at checkout. Check the shipping policy for processing times and your tracking link for the carrier’s latest estimate.",
    href: "/legal/shipping-policy",
    link: "Shipping policy",
  },
  {
    q: "What is your refund and return policy?",
    a: "Sales are generally final and returns are not accepted, except where required by law. For damaged or incorrect items, contact us within 48 hours of delivery with your order number. Include photos of any damage. We’ll review your replacement request.",
    href: "/contact",
    link: "Contact support",
  },
  {
    q: "Who is responsible for how the compounds are used?",
    a: "Purchasers and their laboratories are responsible for appropriate handling, storage and use, and for following applicable laws and institutional protocols. Partners must describe products accurately and share them only for research purposes.",
  },
];

function estimate(sales: number, rate: number) {
  return Math.round(sales * rate) / 100;
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

/* ==========================================
   INTERACTIVE EARNINGS METER
========================================== */

function EarningsMeter({
  percentage,
  commission,
}: {
  percentage: number;
  commission: number;
}) {
  const totalSegments = 65;

  const centerX = 200;
  const centerY = 190;

  const radius = 162;

  const normalized = Math.min(100, Math.max(0, percentage));

  const angle = 180 + (normalized / 100) * 180;

  const radians = (angle * Math.PI) / 180;

  const indicatorX = centerX + radius * Math.cos(radians);
  const indicatorY = centerY + radius * Math.sin(radians);

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      {/* Ambient Light */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[15%] bottom-0 h-[85%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,209,167,0.32)_0%,transparent_72%)]"
      />

      <svg
        viewBox="0 0 400 220"
        aria-hidden="true"
        className="relative block h-auto w-full overflow-visible"
      >
        <defs>
          {/* Gold Progress Gradient */}

          <linearGradient
            id="earnings-progress"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#E5C896" />
            <stop offset="45%" stopColor="#CBA56A" />
            <stop offset="100%" stopColor="#896531" />
          </linearGradient>

          {/* Marker Gradient */}

          <linearGradient
            id="earnings-marker"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#D9B77F" />
            <stop offset="100%" stopColor="#896531" />
          </linearGradient>

          {/* Marker Shadow */}

          <filter
            id="earnings-shadow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="4"
              floodColor="#896531"
              floodOpacity="0.25"
            />
          </filter>
        </defs>

        {/* Outer Decorative Arc */}

        <path
          d="M 14 190 A 186 186 0 0 1 386 190"
          fill="none"
          stroke="#E9DFCE"
          strokeWidth="1"
        />

        {/* Background Arc */}

        <path
          d="M 38 190 A 162 162 0 0 1 362 190"
          fill="none"
          stroke="#F0E9DC"
          strokeWidth="24"
          strokeLinecap="round"
        />

        {/* Animated Gold Arc */}

        <path
          d="M 38 190 A 162 162 0 0 1 362 190"
          fill="none"
          stroke="url(#earnings-progress)"
          strokeWidth="24"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - normalized}
          opacity={normalized === 0 ? 0 : 1}
          className="transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
        />

        {/* Precision Meter Segments */}

        {Array.from({ length: totalSegments }).map((_, index) => {
          const segmentProgress = index / (totalSegments - 1);

          const segmentAngle = Math.PI + segmentProgress * Math.PI;

          const isMajor = index % 8 === 0;

          const innerRadius = 149;
          const outerRadius = 175;

          const x1 = centerX + innerRadius * Math.cos(segmentAngle);
          const y1 = centerY + innerRadius * Math.sin(segmentAngle);

          const x2 = centerX + outerRadius * Math.cos(segmentAngle);
          const y2 = centerY + outerRadius * Math.sin(segmentAngle);

          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FFFDF9"
              strokeWidth={isMajor ? 3.5 : 2}
            />
          );
        })}

        {/* Inner Measurement Ticks */}

        {Array.from({ length: 33 }).map((_, index) => {
          const tickAngle = Math.PI + (index / 32) * Math.PI;

          const isMajor = index % 4 === 0;

          const innerRadius = isMajor ? 132 : 136;
          const outerRadius = 141;

          return (
            <line
              key={index}
              x1={centerX + innerRadius * Math.cos(tickAngle)}
              y1={centerY + innerRadius * Math.sin(tickAngle)}
              x2={centerX + outerRadius * Math.cos(tickAngle)}
              y2={centerY + outerRadius * Math.sin(tickAngle)}
              stroke={isMajor ? "#B99A68" : "#DBCFBA"}
              strokeWidth={isMajor ? 1.6 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Moving Indicator */}

        <g
          style={{
            transform: `translate(${indicatorX}px, ${indicatorY}px)`,
          }}
          className="transition-transform duration-300 ease-out motion-reduce:transition-none"
        >
          <circle r="15" fill="#C6A36A" opacity="0.16" />

          <circle
            r="10"
            fill="#FFFFFF"
            stroke="#D9B77F"
            strokeWidth="1.5"
            filter="url(#earnings-shadow)"
          />

          <circle r="5.5" fill="url(#earnings-marker)" />
        </g>

        {/* Meter Limits */}

        <text
          x="38"
          y="218"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#81735E"
          className="font-sans"
        >
          $0
        </text>

        <text
          x="362"
          y="218"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#81735E"
          className="font-sans"
        >
          $50K
        </text>
      </svg>

      {/* Center Earnings Content */}

      <div className="pointer-events-none absolute inset-x-0 bottom-[12%] flex flex-col items-center justify-center text-center">
        <span className="font-sans text-[10px] font-semibold tracking-[0.09em] text-[#81735E] uppercase sm:text-[12px]">
          Est. Monthly Earnings
        </span>

        <p
          aria-live="polite"
          className="mt-2 font-heading text-[clamp(1.75rem,7vw,3.2rem)] leading-none font-extrabold tracking-[-0.065em] text-[#211D18] tabular-nums"
        >
          {formatCurrency(commission)}
        </p>

        <span className="mt-2 font-sans text-[11px] font-medium text-[#896531] sm:text-[13px]">
          Per month
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   EARNINGS CALCULATOR
========================================== */

interface EarningsCalculatorProps {
  referralSales: number;
  setReferralSales: (value: number) => void;
  activeRate: (typeof rates)[number];
}

function EarningsCalculator({
  referralSales,
  setReferralSales,
  activeRate,
}: EarningsCalculatorProps) {
  const commission = estimate(referralSales, activeRate.rate);

  const percentage = (referralSales / 50000) * 100;

  return (
    <section
      id="partner-estimator"
      aria-labelledby="earnings-heading"
      data-aos="fade-up"
      data-aos-delay="150"
      className="relative mx-auto w-full max-w-[550px] scroll-mt-32"
    >
      {/* Background Lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 -z-10 rounded-[45px] bg-[#EAD1A7]/30 blur-3xl"
      />

      {/* Main Calculator */}

      <div className="relative isolate overflow-hidden rounded-[28px] border border-[#E7DCC8] bg-[#FFFDF9]/95 p-5 shadow-[0_20px_60px_rgba(112,80,30,0.10),0_4px_12px_rgba(112,80,30,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl sm:rounded-[34px] sm:p-7">
        {/* Soft Ambient Highlight */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 -z-10 size-[350px] rounded-full bg-[radial-gradient(circle,rgba(234,209,167,0.32)_0%,transparent_70%)]"
        />

        {/* Calculator Header */}

        <header className="flex items-center justify-between gap-3">
          <div>
            <h2
              id="earnings-heading"
              className="font-heading text-[20px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[24px]"
            >
              Earnings Calculator
            </h2>

            <p className="mt-1 font-sans text-[13px] font-medium text-[#746B5E]">
              Explore your referral potential.
            </p>
          </div>

          <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#E5D1AC] bg-linear-to-br from-[#FFFDF9] to-[#EAD1A7] text-[#896531]">
            <TrendingUp size={23} strokeWidth={1.7} />
          </span>
        </header>

        {/* Interactive Meter */}

        <div className="mt-6">
          <EarningsMeter percentage={percentage} commission={commission} />
        </div>

        {/* ==========================================
            SALES SLIDER
        ========================================== */}

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="referral-sales"
              className="font-sans text-[13px] font-semibold text-[#514638] sm:text-[15px]"
            >
              Monthly {activeRate.name.toLowerCase()} sales
            </label>

            <span className="font-heading text-[20px] font-bold tracking-[-0.04em] text-[#896531] tabular-nums sm:text-[24px]">
              {formatCurrency(referralSales)}
            </span>
          </div>

          {/* Range Input */}

          <input
            id="referral-sales"
            type="range"
            min={0}
            max={50000}
            step={100}
            value={referralSales}
            onChange={(event) => setReferralSales(Number(event.target.value))}
            aria-valuetext={formatCurrency(referralSales)}
            className="pep-earnings-slider mt-5 block h-2 w-full cursor-pointer appearance-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#A48250]"
            style={{
              background: `linear-gradient(to right, #B68A49 0%, #D9B77F ${percentage}%, #EEE6D8 ${percentage}%, #EEE6D8 100%)`,
            }}
          />

          {/* Slider Labels */}

          <div className="mt-3 flex justify-between font-sans text-[11px] font-medium text-[#81735E]">
            <span>$0</span>
            <span>$25,000</span>
            <span>$50,000</span>
          </div>
        </div>

        {/* ==========================================
            COMMISSION DETAILS
        ========================================== */}

        <dl className="mt-6 grid grid-cols-2 divide-x divide-[#E5D5B9] rounded-[20px] border border-[#E9DFCE] bg-linear-to-br from-[#FCF9F3] to-[#F5E9D5] py-4 sm:py-5">
          {/* Commission Rate */}

          <div className="px-3 text-center sm:px-5">
            <dt className="font-sans text-[11px] font-medium text-[#746B5E] sm:text-[13px]">
              Commission Rate
            </dt>

            <dd className="mt-1.5 font-heading text-[25px] leading-tight font-extrabold tracking-[-0.045em] text-[#896531] sm:text-[30px]">
              {activeRate.rate}%
            </dd>
          </div>

          {/* Order Type */}

          <div className="flex flex-col justify-center px-3 text-center sm:px-5">
            <dt className="font-sans text-[11px] font-medium text-[#746B5E] sm:text-[13px]">
              Order Type
            </dt>

            <dd className="mt-1.5 font-heading text-[19px] leading-tight font-bold tracking-[-0.04em] text-[#211D18] sm:text-[24px]">
              {activeRate.name}
            </dd>
          </div>
        </dl>

        {/* Disclaimer */}

        <p className="mt-4 text-center font-sans text-[11px] leading-[1.7] font-medium text-[#81735E] sm:text-xs">
          Illustrative estimates on qualifying sales, subject to program
          approval and terms.
        </p>
      </div>
    </section>
  );
}

/* ==========================================
   PARTNER HERO
========================================== */

function PartnerHero({
  referralSales,
  setReferralSales,
  activeRate,
}: EarningsCalculatorProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-[#E9DFCE] bg-[#FCF9F3] px-4 pt-[calc(var(--header-offset,88px)+32px)] pb-12 sm:px-6 lg:px-8 lg:pb-16">
      {/* Background Gradient */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(115deg,#FFFDF9_0%,#FCF9F3_38%,#F8F1E5_72%,#F3E7D2_100%)]"
      />

      {/* Champagne Lighting */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[35%] -right-[15%] -z-20 h-[170%] w-[80%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,183,127,0.32)_0%,transparent_70%)]"
      />

      {/* Scientific Texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.20)_0.8px,transparent_0.8px)] [background-size:17px_17px] [mask-image:linear-gradient(to_right,transparent_15%,black_90%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20">
        {/* Left Content */}

        <div data-aos="fade-up" className="min-w-0 text-center lg:text-left">
          {/* Heading */}

          <h1 className="font-heading text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.06] font-bold tracking-[-0.06em] text-[#211D18]">
            Shared Vision.
            <span className="mt-1 block bg-linear-to-r from-[#896531] via-[#AE8952] to-[#896531] bg-clip-text pb-2 text-transparent">
              Greater Reach.
            </span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-lg font-sans text-[15px] leading-[1.8] font-medium tracking-[-0.015em] text-[#746B5E] sm:text-[17px] lg:mx-0">
            Connect your research community with Pep Dept. and explore
            commission opportunities through qualifying referrals.
          </p>

          {/* Action Buttons */}

          <div className="mt-7 flex flex-nowrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
            <Link
              href="/contact"
              className="btn-primary h-11! min-w-0! flex-1 px-2! text-[13px]! whitespace-nowrap sm:h-[52px]! sm:flex-none sm:px-7! sm:text-[15px]!"
            >
              Become a Partner
            </Link>

            <a
              href="#commission-tiers"
              className="group inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-[#DCC9A8] bg-white/70 px-2 font-sans text-[13px] font-semibold whitespace-nowrap text-[#49371F] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#F5E9D5] sm:h-[52px] sm:flex-none sm:px-6 sm:text-[14px]"
            >
              <span className="sm:hidden">Commission Rates</span>
              <span className="hidden sm:inline">View Commission Rates</span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                className="hidden shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:block"
              />
            </a>
          </div>

          {/* Program Statistics */}

          <dl className="mx-auto mt-9 grid max-w-[500px] grid-cols-3 divide-x divide-[#DFCEB0] border-t border-[#E5D8C1] pt-7 lg:mx-0">
            {[
              ["20%", "First order"],
              ["10%", "Recurring"],
              ["01", "Referral link"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="flex min-w-0 flex-col-reverse items-center px-2 text-center"
              >
                <dt className="mt-2 font-sans text-[11px] leading-snug font-medium text-[#746B5E] sm:text-[13px]">
                  {label}
                </dt>

                <dd className="font-heading text-[30px] leading-none font-bold tracking-[-0.055em] text-[#29251F] sm:text-[38px]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Earnings Meter */}

        <EarningsCalculator
          referralSales={referralSales}
          setReferralSales={setReferralSales}
          activeRate={activeRate}
        />
      </div>
    </header>
  );
}

const gold =
  "bg-linear-to-r from-[#805C2C] via-[#A17A40] to-[#805C2C] bg-clip-text text-transparent!";
const dark = "bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)]";
const frame = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const textLink =
  "inline-flex items-center gap-1 font-bold text-[#795528] underline decoration-[#D9BE8D] underline-offset-4 transition-colors hover:text-[#352B1D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#896531]";

function Heading({
  label,
  title,
  highlight,
}: {
  label: string;
  title: string;
  highlight: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="mb-2 flex items-center gap-2 font-sans text-xs font-bold tracking-[0.14em] text-[#805C2C] uppercase">
        <span aria-hidden="true" className="h-px w-7 bg-[#C29B62]" />
        {label}
      </p>
      <h2 className="font-heading text-[clamp(1.875rem,3.5vw,3rem)] leading-[1.12] font-extrabold tracking-[-0.05em] text-[#211D18]">
        {title} <span className={gold}>{highlight}</span>
      </h2>
    </div>
  );
}

export default function PartnerProgramPage() {
  const [referralSales, setReferralSales] = useState(4500);
  const [rateIndex, setRateIndex] = useState(1);
  const activeRate = rates[rateIndex] ?? rates[1];
  const earnings = estimate(referralSales, activeRate.rate);

  return (
    <main className="min-h-screen overflow-hidden bg-linear-to-b from-[#FCFAF6] via-[#FEFCF9] to-white font-sans text-[#29251F]">
      <PartnerHero
        referralSales={referralSales}
        setReferralSales={setReferralSales}
        activeRate={activeRate}
      />

      {/* Commission structure */}
      <section
        id="commission-tiers"
        aria-label="Commission structure"
        className="scroll-mt-[calc(var(--header-offset,88px)+12px)] bg-[#FFFDF9] py-10 sm:py-14"
      >
        <div className={frame}>
          <div className="grid items-end gap-3 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
            <Heading
              label="Commission structure"
              title="Two rates."
              highlight="One referral."
            />
            <p className="max-w-xl text-[15px] leading-relaxed text-[#655C50] sm:text-base">
              Select an order type to see what it pays. These rates are
              illustrative. We’ll confirm your final terms at approval.
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose an order type"
            className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5"
          >
            {rates.map((option, index) => {
              const selected = index === rateIndex;
              return (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setRateIndex(index)}
                  className={`group relative flex min-w-0 flex-col rounded-[22px] border p-5 text-left transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#896531] sm:rounded-[26px] sm:p-7 ${selected ? "border-[#C6A36A] bg-[#FBF2E1] shadow-[0_5px_18px_rgba(137,100,42,0.08)]" : "border-[#E9DFCE] bg-white hover:border-[#D4B47E] hover:bg-[#FFFBF3]"}`}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-heading text-xl font-bold tracking-[-0.035em] sm:text-2xl">
                      {option.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-6 place-items-center rounded-full border ${selected ? dark + " border-transparent text-[#F5DFB8]" : "border-[#D8C7A7] bg-[#FFFDF9]"}`}
                    >
                      {selected && <Check size={15} strokeWidth={2.4} />}
                    </span>
                  </span>
                  <span className="mt-4 flex w-full items-center gap-4 sm:gap-6">
                    <span
                      className={`shrink-0 font-heading text-[clamp(2.5rem,5vw,4.25rem)] leading-none font-extrabold tracking-[-0.07em] tabular-nums ${gold}`}
                    >
                      {option.rate}%
                    </span>
                    <span className="max-w-sm border-l border-[#E1CFAD] pl-4 text-[15px] leading-relaxed text-[#605644] sm:pl-6 sm:text-base">
                      {option.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`${dark} mt-4 flex flex-col gap-4 rounded-[20px] px-5 py-4 text-[#FFF9EF] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5`}
          >
            <p
              aria-live="polite"
              aria-atomic="true"
              className="text-[15px] leading-relaxed text-[#F0E7D9] sm:text-base"
            >
              At{" "}
              <strong className="text-[#FFF9EF]">
                {formatCurrency(referralSales)}
              </strong>{" "}
              in monthly {rateIndex === 0 ? "first orders" : "recurring orders"}
              , you could earn{" "}
              <strong className="whitespace-nowrap font-heading text-xl font-extrabold tracking-tight text-[#F0D19D] tabular-nums">
                {formatCurrency(earnings)}
              </strong>{" "}
              a month.
            </p>
            <a
              href="#partner-estimator"
              className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-[#E5C58E]/30 bg-[#E5C58E]/10 px-4 text-sm font-bold text-[#F5DFB8] transition-colors hover:bg-[#E5C58E]/20"
            >
              Adjust in the estimator
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-label="How it works"
        className="border-y border-[#EEE5D6] bg-linear-to-b from-[#FCF8F0] to-[#FFFDF9] py-10 sm:py-14"
      >
        <div className={frame}>
          <Heading
            label="How it works"
            title="Four steps."
            highlight="No guesswork."
          />
          <ol className="mt-7 grid gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
            {steps.map(({ title, text, icon: Icon }, index) => (
              <li
                key={title}
                className="group grid grid-cols-[44px_1fr] gap-4 sm:block"
              >
                <div className="flex items-start gap-3 sm:mb-4 sm:items-center">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[15px] border border-[#E6D5B5] bg-[#F8ECD6] text-[#765221] transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-[#E4D4B8] sm:block"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-[-0.035em]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#655C50]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Partner overview */}
      <section
        aria-label="Why partner with Pep Dept."
        className="py-10 sm:py-14"
      >
        <div
          className={`${frame} grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}
        >
          <div>
            <Heading
              label="Why partner with Pep Dept."
              title="Research compounds."
              highlight="Documentation to match."
            />
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#655C50]">
              When a colleague asks about a compound, you can point them to its
              specifications and the report for their lot.
            </p>
            <Link
              href="/coa"
              className={`${dark} mt-5 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] font-bold text-[#F5DFB8] transition-shadow hover:shadow-lg`}
            >
              Explore COA Library <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-[#EAE0CF] rounded-[24px] border border-[#EAE0CF] bg-[#FCF9F3] px-5 sm:px-7">
            {reasons.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex items-start gap-4 py-5">
                <Icon
                  className="mt-1 shrink-0 text-[#896531]"
                  size={23}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-[-0.035em]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#655C50]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Program benefits */}
      <section
        aria-label="Program benefits"
        className="bg-linear-to-b from-[#FFFDF9] via-[#FAF4E8] to-[#FFFDF9] py-10 sm:py-14"
      >
        <div className={frame}>
          <Heading
            label="Program benefits"
            title="Why researchers"
            highlight="recommend Pep Dept."
          />
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {benefits.map(({ title, text, icon: Icon }) => (
              <li
                key={title}
                className="group flex gap-3.5 rounded-[20px] border border-[#EDE2D0] bg-[#FFFEFB] p-5 transition-colors duration-300 hover:border-[#D7B986] sm:p-6"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-[13px] border border-[#EADABE] bg-[#FBF3E4] text-[#805C2C] transition-colors duration-300 group-hover:bg-[#F5E5C8]">
                  <Icon size={21} strokeWidth={1.65} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg leading-tight font-bold tracking-[-0.035em]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#655C50]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions */}
      <section
        aria-label="Partner questions"
        className="bg-[#FFFDF9] pt-8 pb-12 sm:pt-12 sm:pb-16"
      >
        <div
          className={`${frame} grid items-start gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14`}
        >
          <div>
            <Heading label="Questions" title="Before you" highlight="apply." />
            <p className="mt-4 max-w-sm text-[15px] leading-7 text-[#655C50] sm:text-base">
              Something else?{" "}
              <Link href="/contact" className={textLink}>
                Contact the team
              </Link>{" "}
              or read the{" "}
              <Link href="/privacy-policy" className={textLink}>
                affiliate terms
              </Link>
              .
            </p>
            <Link href="/contact" className="btn-primary mt-6">
              Become a Partner
            </Link>
          </div>
          <div className="divide-y divide-[#E9DFCE] border-y border-[#E9DFCE]">
            {questions.map(({ q, a, href, link }) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-[16px] font-bold tracking-[-0.025em] transition-colors hover:text-[#805C2C] focus-visible:outline-2 focus-visible:outline-[#A48250] sm:py-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#E9D9BB] bg-[#FAF2E3] text-[#805C2C] transition-colors group-open:border-[#29251F] group-open:bg-[#29251F] group-open:text-[#F5DFB8]">
                    <ChevronDown
                      aria-hidden="true"
                      size={17}
                      className="transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </span>
                </summary>
                <div className="pb-5 text-[15px] leading-7 text-[#625747] sm:pr-12 sm:text-base">
                  <p>{a}</p>
                  {href && (
                    <Link href={href} className={`${textLink} mt-2`}>
                      {link}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Premium Range Slider */}

      <style jsx global>{`
        .pep-earnings-slider::-webkit-slider-thumb {
          appearance: none;
          width: 23px;
          height: 23px;
          border-radius: 50%;
          border: 4px solid #fffdf9;
          background: linear-gradient(135deg, #d9b77f, #896531);
          box-shadow:
            0 0 0 1px #c6a36a,
            0 3px 10px rgba(137, 101, 49, 0.25);
          cursor: grab;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .pep-earnings-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow:
            0 0 0 5px rgba(198, 163, 106, 0.16),
            0 3px 12px rgba(137, 101, 49, 0.3);
        }

        .pep-earnings-slider:active::-webkit-slider-thumb {
          cursor: grabbing;
          transform: scale(1.1);
        }

        .pep-earnings-slider::-moz-range-thumb {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          border: 4px solid #fffdf9;
          background: linear-gradient(135deg, #d9b77f, #896531);
          box-shadow:
            0 0 0 1px #c6a36a,
            0 3px 10px rgba(137, 101, 49, 0.25);
          cursor: grab;
        }

        .pep-earnings-slider:active::-moz-range-thumb {
          cursor: grabbing;
        }
      `}</style>
    </main>
  );
}
