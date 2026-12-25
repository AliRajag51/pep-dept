"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Product, ProductVariant } from "@/data/products";
import Image from "next/image";
import {
  ArrowUpRight,
  FileCheck2,
  FlaskConical,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
  Package,
  Droplets,
  Truck,
  BadgeCheck,
  Headset,
  LockKeyhole,
} from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Microscope,
  ScanLine,
  ExternalLink,
} from "lucide-react";

import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

import { useCart } from "@/context/CartContext";
import BestSeller from "./BestSeller";
import Link from "next/link";

const money = (value: number) => formatMoney(Number(value) || 0);

function Gallery({ product }: { product: Product }) {
  const images = useMemo(
    () => [
      ...new Set(
        [product.image, ...(product.gallery || [])].filter(
          (image): image is string => Boolean(image)
        )
      ),
    ],
    [product.image, product.gallery]
  );
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setActive(0);
    setZoom(false);
  }, [product.slug]);

  useEffect(() => {
    if (!zoom) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [zoom]);

  const current = images[active] || images[0];

  return (
    <div className="w-full min-w-0">
      {/* MAIN PRODUCT IMAGE */}

      <div className="group relative h-[350px] w-full overflow-hidden rounded-2xl border border-primary/10 bg-accent-light sm:h-130 lg:h-160">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            className="object-fill transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FlaskConical size={80} className="text-primary/25" />
          </div>
        )}
      </div>

      {/* PRODUCT THUMBNAILS */}

      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`relative h-[76px] w-[76px] overflow-hidden rounded-xl border-2 bg-accent-light transition-all duration-300 ${
                active === index
                  ? "border-secondary shadow-[0_3px_12px_rgba(221,165,32,0.12)]"
                  : "border-transparent hover:border-primary/30"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="76px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Strengths({
  variants,
  index,
  setIndex,
}: {
  variants: ProductVariant[];
  index: number;
  setIndex: (index: number) => void;
}) {
  return (
    <div>
      {/* Strength Heading */}

      <div className="mb-3">
        <span className="font-heading text-sm font-bold tracking-[-0.025em] text-[#080F1B] sm:text-base">
          Select Strength
        </span>
      </div>

      {/* Strength Options */}

      <div className="inline-flex flex-wrap items-center gap-1 rounded-[22px] border border-[#E2E8F0] bg-[#F1F4F8] p-1">
        {variants.map((item, i) => {
          const selected = index === i;
          const soldOut = item.inStock === false;

          return (
            <button
              key={item.id || i}
              type="button"
              disabled={soldOut}
              onClick={() => setIndex(i)}
              aria-pressed={selected}
              className={`inline-flex h-8 shrink-0 items-center justify-center rounded-full px-4 font-sans text-[14px] leading-none font-bold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected
                  ? "bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_2px_5px_rgba(8,15,27,0.14)]"
                  : "text-[#526176] enabled:hover:bg-white enabled:hover:text-[#080F1B] enabled:hover:shadow-[0_2px_5px_rgba(15,23,42,0.06)]"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {item.label}

              {soldOut && (
                <span className="ml-1.5 text-[10px] font-normal">
                  (Sold out)
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Packs({
  price,
  selectedPack,
  setSelectedPack,
  stock,
}: {
  product: Product;
  price: number;
  selectedPack: number;
  setSelectedPack: (size: number) => void;
  stock: number;
}) {
  return (
    <section aria-labelledby="packs-title">
      {/* Bundle Heading */}

      <div className="mt-6 mb-4">
        <h2
          id="packs-title"
          className="font-heading text-sm font-bold tracking-[-0.025em] text-[#080F1B] sm:text-base"
        >
          Bundle &amp; Save
        </h2>
      </div>

      {/* Bundle Options */}

      <div className="grid grid-cols-2 gap-2.5">
        {PACK_OPTIONS.map((item) => {
          const selected = selectedPack === item.quantity;
          const unavailable = item.quantity > stock;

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
              ((price * (item.quantity - item.freeQuantity)) / item.quantity) *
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
                  : "border-[#E2E8F0] bg-[#F8FAFC] enabled:hover:border-[#A9BEDB] enabled:hover:bg-[#EEF4FC] enabled:hover:shadow-[0_3px_10px_rgba(15,23,42,0.05)]"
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

              <span className="relative hidden h-14 w-[64px] shrink-0 items-center justify-center transition-transform duration-500 ease-out group-enabled:group-hover:-translate-y-0.5 motion-reduce:transform-none min-[380px]:flex sm:w-[82px]">
                {positions.map((position, index) => (
                  <span
                    key={index}
                    className="absolute h-[64px] w-[34px] sm:h-[76px] sm:w-[40px]"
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
                      sizes="(min-width: 640px) 40px, 34px"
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
                  <strong className="font-bold text-[#173D70] tabular-nums">
                    {formatMoney(discountedUnitPrice)}
                  </strong>{" "}
                  each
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
    </section>
  );
}

function Quantity({
  value,
  onChange,
  max,
}: {
  value: number;
  onChange: (value: number) => void;
  max: number;
}) {
  return (
    <div className="flex h-12 shrink-0 items-center rounded-full border border-[#DCE3ED] bg-[#F1F4F8] px-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#101D30] transition-all duration-300 enabled:hover:bg-[#101D30] enabled:hover:text-white enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-primary sm:size-9"
      >
        <Minus size={17} strokeWidth={2} aria-hidden="true" />
      </button>

      <span className="w-6 text-center font-sans text-base font-bold text-[#080F1B] tabular-nums sm:w-8">
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[#101D30] transition-all duration-300 enabled:hover:bg-[#101D30] enabled:hover:text-white enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-primary sm:size-9"
      >
        <Plus size={17} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}

function ProductInformation({
  product,
  specificationRows,
}: {
  product: Product;
  specificationRows: {
    label: string;
    value: string;
  }[];
}) {
  const [selectedBatch, setSelectedBatch] = useState(0);

  /* ==========================================
     SAMPLE BATCH DATA
  ========================================== */

  const batches = [
    {
      id: "DEMO-1299",
      name: product.name,
      date: "Nov 26, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.95,
      netContent: "10.67 mg",
      identity: product.name,
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: "Not detected",
      demo: true,
    },
    {
      id: "DEMO-1279",
      name: product.name,
      date: "Nov 7, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.89,
      netContent: "10.15 mg",
      identity: product.name,
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: "Not detected",
      demo: true,
    },
    {
      id: "DEMO-1145",
      name: product.name,
      date: "Oct 18, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.92,
      netContent: "10.32 mg",
      identity: product.name,
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: "Not detected",
      demo: true,
    },
    {
      id: "DEMO-1032",
      name: product.name,
      date: "Sep 4, 2026",
      laboratory: "Freedom Diagnostics",
      purity: 99.96,
      netContent: "10.48 mg",
      identity: product.name,
      endotoxin: "Pass",
      microbial: "No DNA detected",
      heavyMetals: "Not detected",
      fentanyl: "Not detected",
      demo: true,
    },
  ];

  const batch = batches[selectedBatch];

  /* ==========================================
     ANALYTICAL PARAMETERS
  ========================================== */

  const getResults = (item: (typeof batches)[number]) => [
    {
      title: "Identity",
      method: "LC-MS",
      value: item.identity,
      status: "Confirmed",
    },
    {
      title: "Purity",
      method: "HPLC-UV",
      value: `${item.purity.toFixed(2)}%`,
      status: "Reported",
    },
    {
      title: "Net Content",
      method: "",
      value: item.netContent,
      status: "Reported",
    },
    {
      title: "Endotoxin",
      method: "",
      value: item.endotoxin,
      status: "",
    },
    {
      title: "Microbial",
      method: "PCR",
      value: item.microbial,
      status: "",
    },
    {
      title: "Heavy Metals",
      method: "",
      value: item.heavyMetals,
      status: "",
    },
    {
      title: "Fentanyl",
      method: "",
      value: item.fentanyl,
      status: "",
    },
  ];

  const results = getResults(batch);

  /* ==========================================
     PRODUCT SPECIFICATIONS
  ========================================== */

  const recordRows = specificationRows.filter((row) =>
    [
      "CAS Number",
      "Molecular Weight",
      "Molecular Formula",
      "Strengths",
    ].includes(row.label)
  );

  const storageRows = specificationRows.filter((row) =>
    ["Form", "Container", "Intended Use"].includes(row.label)
  );

  /* ==========================================
     BATCH NAVIGATION
  ========================================== */

  const batchSliderRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const selectBatch = (index: number, review = false) => {
    setSelectedBatch(index);

    const slider = batchSliderRef.current;
    const card = slider?.children[index];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (slider && card instanceof HTMLElement) {
      const sliderRect = slider.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();

      slider.scrollTo({
        left:
          slider.scrollLeft +
          cardRect.left -
          sliderRect.left -
          (slider.clientWidth - card.offsetWidth) / 2,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    }

    if (review) {
      dashboardRef.current?.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  };

  const previousBatch = () => {
    selectBatch((selectedBatch - 1 + batches.length) % batches.length);
  };

  const nextBatch = () => {
    selectBatch((selectedBatch + 1) % batches.length);
  };

  const goldText =
    "bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent!";

  return (
    <section
      aria-label="Product information and laboratory certificates"
      className="mt-12 w-full min-w-0 border-t border-[#E2E8F0] pt-10 sm:mt-16 sm:pt-14"
    >
      {/* ==========================================
        LABORATORY DASHBOARD
    ========================================== */}

      <div
        ref={dashboardRef}
        className="scroll-mt-[calc(var(--header-offset,88px)+20px)]"
      >
        <div className="grid min-w-0 items-stretch gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          {/* ==========================================
            DARK CERTIFICATE SUMMARY
        ========================================== */}

          <div
            data-aos="fade-up"
            className="relative isolate flex min-w-0 flex-col overflow-hidden rounded-[26px] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] p-6 shadow-[0_10px_28px_rgba(8,15,27,0.15)] sm:rounded-[30px] sm:p-8 lg:p-9"
          >
            {/* Subtle Blue Light */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-36 -right-24 -z-10 size-[400px] rounded-full bg-[radial-gradient(circle,rgba(94,145,211,0.18)_0%,transparent_70%)]"
            />

            {/* Scientific Dot Texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(148,184,232,0.16)_0.8px,transparent_0.8px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom_left,black,transparent_55%)]"
            />

            {/* Certificate Header */}

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FileCheck2
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-[#94B8E8]"
                />

                <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-[#C4D9F5] uppercase sm:text-[11px]">
                  Certificate of Analysis
                </span>
              </div>

              <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#B8D5FF]/20 bg-[#94B8E8]/10 px-3 py-1.5 font-sans text-[10px] leading-none font-bold tracking-[0.06em] text-[#B8D5FF] uppercase">
                {batch.demo ? "Sample" : "COA"}
              </span>
            </div>

            {/* Product Name */}

            <div className="mt-7 sm:mt-9">
              <h3 className="font-heading text-[32px] leading-[1.12] font-extrabold tracking-[-0.055em] wrap-break-word text-[#F8FAFC] sm:text-[40px] lg:text-[44px]">
                {product.name}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                  <ScanLine
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="text-[#94B8E8]"
                  />
                  Lot
                  <span className="font-mono font-semibold text-[#E2EDFF]">
                    {batch.id}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-[#6486B0]"
                />

                <span className="font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                  {batch.date}
                </span>
              </div>
            </div>

            {/* ==========================================
              PURITY DISPLAY
          ========================================== */}

            <div className="my-7 sm:my-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                    {batch.demo ? "Sample Purity" : "Reported Purity"}
                  </p>

                  <p
                    aria-live="polite"
                    className="mt-1.5 bg-linear-to-r from-white via-[#D6E8FF] to-[#94B8E8] bg-clip-text font-heading text-[52px] leading-none font-extrabold tracking-[-0.07em] text-transparent tabular-nums sm:text-[64px] lg:text-[68px]"
                  >
                    {batch.purity.toFixed(2)}
                    <span className="ml-1 text-[32px] tracking-[-0.045em] sm:text-[40px]">
                      %
                    </span>
                  </p>
                </div>

                {/* Testing Method */}

                <span className="mb-1.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B8D5FF]/20 bg-[#94B8E8]/8 px-3 py-2 font-sans text-[11px] leading-none font-semibold text-[#B8D5FF] sm:text-[12px]">
                  <FlaskConical
                    size={14}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  HPLC-UV
                </span>
              </div>

              {/* Purity Progress Bar */}

              <div
                role="progressbar"
                aria-label={batch.demo ? "Sample purity" : "Reported purity"}
                aria-valuenow={batch.purity}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-5 h-[6px] w-full overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="relative h-full overflow-hidden rounded-full bg-linear-to-r from-[#3268A8] via-[#79A7E3] to-[#D6E8FF] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                  style={{ width: `${batch.purity}%` }}
                >
                  <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent" />
                </div>
              </div>
            </div>

            {/* ==========================================
              CERTIFICATE INFORMATION
          ========================================== */}

            <div className="mb-6 divide-y divide-white/10 border-y border-white/10">
              {/* Laboratory */}

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="flex shrink-0 items-center gap-2 font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                  <Microscope
                    size={17}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-[#94B8E8]"
                  />
                  Laboratory
                </span>

                <span className="text-right font-sans text-[13px] font-semibold text-[#F8FAFC] sm:text-[15px]">
                  {batch.laboratory}
                </span>
              </div>

              {/* Net Content */}

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                  <Package
                    size={17}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-[#94B8E8]"
                  />
                  Net Content
                </span>

                <span className="font-sans text-[14px] font-bold text-[#F8FAFC] tabular-nums sm:text-[15px]">
                  {batch.netContent}
                </span>
              </div>

              {/* Test Date */}

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="flex items-center gap-2 font-sans text-[13px] font-medium text-[#B8C6DA] sm:text-[14px]">
                  <CalendarDays
                    size={17}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-[#94B8E8]"
                  />
                  Completed
                </span>

                <span className="font-sans text-[14px] font-semibold text-[#F8FAFC] sm:text-[15px]">
                  {batch.date}
                </span>
              </div>
            </div>

            {/* CTA */}

            <div className="mt-auto">
              <Link
                href="/coa"
                className="btn-primary h-[52px]! w-full border! border-[#94B8E8]/35! text-[15px]! shadow-[0_4px_16px_rgba(0,0,0,0.15)]! hover:border-[#B8D5FF]/60!"
              >
                Explore COA Library
              </Link>
            </div>
          </div>

          {/* ==========================================
            ANALYTICAL RESULTS
        ========================================== */}

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.045)] sm:rounded-[30px] sm:p-7 lg:p-8"
          >
            {/* Header */}

            <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
              <div className="min-w-0">
                <p className="mb-1.5 font-sans text-[10px] font-bold tracking-[0.16em] text-[#24558F] uppercase sm:text-[11px]">
                  {batch.demo
                    ? "Sample Analytical Report"
                    : "Analytical Report"}
                </p>

                <h3 className="font-heading text-[24px] leading-tight font-extrabold tracking-[-0.045em] text-[#080F1B] sm:text-[30px]">
                  Batch <span className="">Results.</span>
                </h3>
              </div>

              <span className="flex size-12 shrink-0 items-center justify-center rounded-[16px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-[#E1EDFF] shadow-[0_4px_12px_rgba(8,15,27,0.12)] sm:size-14">
                <Microscope size={26} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>

            {/* Results List */}

            <div className="flex flex-1 flex-col divide-y divide-[#E8EDF4]">
              {results.map(({ title, method, value, status }, index) => (
                <div
                  key={title}
                  className="group/test flex flex-1 items-center justify-between gap-3 py-3.5 sm:py-4"
                >
                  {/* Parameter */}

                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden size-8 shrink-0 items-center justify-center rounded-[10px] border border-[#DCE6F3] bg-[#EEF4FC] font-mono text-[11px] font-semibold text-[#24558F] transition-all duration-300 group-hover/test:border-[#B8CDE8] group-hover/test:bg-[#DCE9FA] sm:flex">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <p className="font-heading text-[14px] leading-tight font-bold tracking-[-0.025em] text-[#101D30] sm:text-[15px]">
                        {title}
                      </p>

                      {method && (
                        <p className="mt-1 font-sans text-[11px] font-medium text-[#64748B] sm:text-[12px]">
                          {method}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Reported Value */}

                  <div className="flex max-w-[60%] flex-wrap items-center justify-end gap-2 text-right sm:gap-3">
                    {status ? (
                      <>
                        <span className="font-sans text-[13px] font-bold wrap-anywhere text-[#080F1B] tabular-nums sm:text-[15px]">
                          {value}
                        </span>

                        <span
                          className={`hidden items-center justify-center rounded-full border px-2.5 py-1.5 font-sans text-[10px] leading-none font-bold sm:inline-flex ${
                            status === "Confirmed"
                              ? "border-[#C5D9F3] bg-[#E5EEF9] text-[#173D70]"
                              : "border-[#E2E8F0] bg-[#F1F4F8] text-[#526176]"
                          }`}
                        >
                          {status}
                        </span>
                      </>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6E2F2] bg-[#EEF4FC] px-2.5 py-1.5 font-sans text-[11px] leading-tight font-bold text-[#173D70] transition-colors duration-300 group-hover/test:bg-[#DCE9FA] sm:px-3 sm:text-[12px]">
                        <Check
                          size={13}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="shrink-0"
                        />

                        {value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Notice */}

            <div className="mt-3 flex items-start gap-2.5 rounded-[16px] border border-[#DCE6F3] bg-[#EEF4FC] p-3.5 sm:p-4">
              <FileCheck2
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#24558F]"
              />

              <p className="font-sans text-[12px] leading-[1.7] font-medium text-muted sm:text-[13px]">
                {batch.demo && "Sample results for demonstration only. "}
                Refer to the original certificate for assay methods,
                specifications and reporting limits.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ==========================================
        BATCH HISTORY
    ========================================== */}

      <div className="relative isolate mt-10 min-w-0 overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-linear-to-b from-[#F8FAFC] via-[#EEF3FA] to-[#F8FAFC] px-4 py-6 sm:mt-12 sm:rounded-[32px] sm:p-7 lg:p-8">
        {/* Background Texture */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(50,104,168,0.13)_0.8px,transparent_0.8px)] [background-size:17px_17px] [mask-image:linear-gradient(to_bottom_left,black,transparent_45%)]"
        />

        {/* ==========================================
          HISTORY HEADER
      ========================================== */}

        <div className="mb-6 flex items-center justify-between gap-3 sm:mb-8">
          <div className="min-w-0">
            <h3 className="font-heading text-[24px] leading-tight font-extrabold tracking-[-0.05em] text-[#080F1B] sm:text-[32px] lg:text-[36px]">
              Batch <span className="">History.</span>
            </h3>

            <p className="mt-2 font-sans text-[13px] leading-relaxed font-medium text-muted sm:text-[15px]">
              Select a batch to explore its results.
            </p>
          </div>

          {/* Slider Navigation */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={previousBatch}
              aria-label="Previous batch"
              className="group/previous flex size-10 items-center justify-center rounded-full border border-[#DCE3ED] bg-white text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.05)] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-12"
            >
              <ArrowLeft
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/previous:-translate-x-0.5"
              />
            </button>

            <button
              type="button"
              onClick={nextBatch}
              aria-label="Next batch"
              className="group/next flex size-10 items-center justify-center rounded-full border border-[#DCE3ED] bg-white text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.05)] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-12"
            >
              <ArrowRight
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/next:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        {/* ==========================================
          DETAILED BATCH CARDS
      ========================================== */}

        <div
          ref={batchSliderRef}
          className="flex w-full min-w-0 snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain pt-1 pb-4 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {batches.map((item, index) => {
            const selected = selectedBatch === index;
            const batchResults = getResults(item);

            return (
              <article
                key={item.id}
                className={`group/batch relative isolate flex w-[88%] min-w-0 shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border p-5 transition-all duration-500 ease-out sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] xl:w-[calc((100%-60px)/4)] ${
                  selected
                    ? "border-[#3268A8] bg-linear-to-b from-[#F1F6FD] via-white to-[#EEF4FC] shadow-[0_6px_18px_rgba(36,85,143,0.10)]"
                    : "border-[#E2E8F0] bg-white shadow-[0_3px_10px_rgba(15,23,42,0.035)] hover:border-[#B8C8DE] hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)]"
                }`}
              >
                {/* Selected Top Accent */}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-6 top-0 h-[3px] origin-center rounded-b-full bg-linear-to-r from-[#94B8E8] via-[#173D70] to-[#94B8E8] transition-transform duration-500 ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />

                {/* Product Header */}

                <div className="flex items-start justify-between gap-2">
                  <h4 className="min-w-0 font-heading text-[17px] leading-tight font-extrabold tracking-[-0.04em] wrap-anywhere text-[#080F1B] sm:text-[18px]">
                    {product.name}
                  </h4>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 font-sans text-[10px] leading-none font-bold transition-all duration-300 ${
                      selected
                        ? "border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white"
                        : "border-[#E2E8F0] bg-[#F1F4F8] text-[#526176]"
                    }`}
                  >
                    {selected && (
                      <Check size={11} strokeWidth={2.4} aria-hidden="true" />
                    )}

                    {selected ? "Selected" : item.demo ? "Sample" : "COA"}
                  </span>
                </div>

                {/* Lot and Date */}

                <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-sans text-[12px] font-medium text-muted">
                  <span>
                    Lot{" "}
                    <span className="font-mono font-semibold text-[#173D70]">
                      {item.id}
                    </span>
                  </span>

                  <span className="text-[#94A3B8]">·</span>

                  <span>{item.date}</span>
                </p>

                {/* ==========================================
                  PURITY
              ========================================== */}

                <div className="mt-5">
                  <p className="bg-linear-to-r from-[#080F1B] via-[#173D70] to-[#3268A8] bg-clip-text font-heading text-[36px] leading-none font-extrabold tracking-[-0.06em] text-transparent tabular-nums sm:text-[40px]">
                    {item.purity.toFixed(2)}
                    <span className="text-[25px]">%</span>
                  </p>

                  <p className="mt-2 font-sans text-[12px] font-medium text-muted">
                    {item.demo ? "Sample purity" : "Reported purity"}
                  </p>

                  <div className="mt-3 h-[4px] w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-[#080F1B] via-[#173D70] to-[#5083C2] transition-[width] duration-700 motion-reduce:transition-none"
                      style={{ width: `${item.purity}%` }}
                    />
                  </div>
                </div>

                {/* ==========================================
                  ALL SEVEN TEST RESULTS
              ========================================== */}

                <dl className="mt-4 flex-1 divide-y divide-[#E8EDF4]">
                  {batchResults.map(({ title, method, value }, resultIndex) => (
                    <div
                      key={title}
                      className="flex items-center justify-between gap-2 py-3"
                    >
                      <dt className="min-w-0 font-sans text-[12px] leading-snug font-medium text-muted">
                        {title}

                        {method && (
                          <span className="ml-1 text-[10px] text-[#64748B]">
                            ({method})
                          </span>
                        )}
                      </dt>

                      <dd
                        className={`max-w-[55%] text-right font-sans text-[12px] leading-snug font-bold wrap-anywhere tabular-nums sm:text-[13px] ${
                          resultIndex >= 3 ? "text-[#24558F]" : "text-[#080F1B]"
                        }`}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}

                  {/* Laboratory */}

                  <div className="flex items-center justify-between gap-2 border-b border-[#E8EDF4] py-3">
                    <dt className="font-sans text-[12px] font-medium text-muted">
                      Laboratory
                    </dt>

                    <dd className="max-w-[62%] text-right font-sans text-[12px] leading-snug font-bold text-[#080F1B] sm:text-[13px]">
                      {item.laboratory}
                    </dd>
                  </div>
                </dl>

                {/* ==========================================
                  REVIEW BATCH
              ========================================== */}

                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectBatch(index, true)}
                  className="group/review mt-4 inline-flex w-fit items-center gap-1.5 rounded-sm font-sans text-[13px] font-bold text-[#24558F] transition-colors duration-300 hover:text-[#080F1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="relative">
                    Review this batch
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-px origin-left bg-[#5083C2] transition-transform duration-500 group-hover/review:scale-x-75"
                    />
                  </span>

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/review:translate-x-0.5 group-hover/review:-translate-y-0.5"
                  />
                </button>

                {/* Certificate Library */}

                <Link
                  href="/coa"
                  className="btn-primary mt-5 h-11! w-full text-[13px]!"
                >
                  View COA Library
                </Link>
              </article>
            );
          })}
        </div>

        {/* ==========================================
          BATCH INDICATORS
      ========================================== */}

        <div className="mt-3 flex items-center justify-center gap-2">
          {batches.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectBatch(index)}
              aria-label={`Select batch ${index + 1}`}
              aria-pressed={selectedBatch === index}
              className="flex h-7 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ease-out ${
                  selectedBatch === index
                    ? "w-8 bg-[#101D30]"
                    : "w-1.5 bg-[#CBD5E1] hover:bg-[#6486B0]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PRODUCT BENEFITS
========================================== */

interface ProductBenefitsProps {
  lot?: string;
}

function ProductBenefits({ lot }: ProductBenefitsProps) {
  const benefits = [
    {
      title: "Fast Shipping",
      description: "Ships from Nashville, TN.",
      detail: "Free 2-day over $200",
      icon: Truck,
      href: "/shipping-policy",
      link: "Shipping Policy",
    },
    {
      title: "Lab Tested",
      description: lot ? `Lot ${lot}` : "Independent lab testing.",
      detail: "Batch-specific reports",
      icon: BadgeCheck,
      href: "/coa",
      link: "View COAs",
    },
    {
      title: "Need Help?",
      description: "Questions before ordering?",
      detail: "Our team is here to help",
      icon: Headset,
      href: "/contact",
      link: "Contact Us",
    },
  ];

  return (
    <section
      aria-label="Product and shipping benefits"
      className="mt-6 w-full min-w-0"
    >
      {/* ==========================================
        COMPLIMENTARY SOLUTION
    ========================================== */}

      <div className="group/gift relative isolate flex items-center gap-3.5 overflow-hidden rounded-[20px] border border-[#D6E2F2] bg-linear-to-r from-[#EEF4FC] via-[#F8FAFD] to-[#E5EEF9] px-4 py-4 transition-all duration-500 hover:border-[#A9BEDB] sm:gap-4 sm:px-5 sm:py-5">
        {/* Decorative Rings */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-10 -z-10 size-36 -translate-y-1/2 rounded-full border border-[#94B8E8]/25 transition-transform duration-1000 ease-out group-hover/gift:scale-110"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-5 -z-10 size-24 -translate-y-1/2 rounded-full border border-[#94B8E8]/35 transition-transform duration-1000 ease-out group-hover/gift:scale-110"
        />

        {/* Solution Icon */}

        <div className="relative flex size-12 shrink-0 items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] shadow-[0_4px_12px_rgba(8,15,27,0.12)] sm:size-14">
          <Droplets
            size={25}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#DBEAFE] transition-transform duration-500 ease-out group-hover/gift:-rotate-12 group-hover/gift:scale-110 motion-reduce:transform-none sm:size-7"
          />

          <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full border-2 border-[#EEF4FC] bg-[#94B8E8] font-sans text-[14px] leading-none font-bold text-[#080F1B]">
            +
          </span>
        </div>

        {/* Gift Information */}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-heading text-[15px] leading-snug font-extrabold tracking-[-0.035em] text-[#080F1B] sm:text-[17px]">
              3ml Reconstitution Solution
            </h3>

            <span className="inline-flex items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-2.5 py-1 font-sans text-[10px] leading-none font-extrabold tracking-[0.06em] text-white uppercase">
              Free
            </span>
          </div>

          <p className="mt-1 font-sans text-[13px] leading-relaxed font-medium text-muted sm:text-[14px]">
            One automatically added for every vial.
          </p>
        </div>
      </div>

      {/* ==========================================
        SHIPPING INFORMATION
    ========================================== */}

      <div className="flex items-center gap-2.5 px-1 py-4">
        <span className="relative flex size-2 shrink-0">
          <span className="absolute inline-flex size-full rounded-full bg-[#5083C2] opacity-50 motion-safe:animate-ping" />

          <span className="relative inline-flex size-2 rounded-full bg-[#24558F]" />
        </span>

        <p className="font-sans text-[13px] leading-relaxed font-medium text-muted sm:text-[14px]">
          <strong className="font-bold text-[#101D30]">
            Same-day shipping
          </strong>{" "}
          before 12 PM CT, Mon–Fri.
        </p>
      </div>

      {/* ==========================================
        BENEFIT CARDS
    ========================================== */}

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {benefits.map(
          ({ title, description, detail, icon: Icon, href, link }) => (
            <Link
              key={title}
              href={href}
              className="group/benefit relative isolate flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white px-2.5 py-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.035)] transition-all duration-500 ease-out hover:border-[#B8C8DE] hover:shadow-[0_8px_20px_rgba(15,23,42,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:-translate-y-1 sm:rounded-[20px] sm:p-4"
            >
              {/* Hover Background */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white via-[#F5F8FC] to-[#E9F1FC] opacity-0 transition-opacity duration-500 group-hover/benefit:opacity-100"
              />

              {/* Icon and Arrow */}

              <div className="mb-3 flex items-center justify-between">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[12px] border border-[#DCE6F3] bg-[#EEF4FC] text-[#173D70] transition-all duration-500 group-hover/benefit:border-[#101D30] group-hover/benefit:bg-[#101D30] group-hover/benefit:text-white group-hover/benefit:shadow-[0_3px_8px_rgba(8,15,27,0.12)] sm:size-10 sm:rounded-[14px]">
                  <Icon
                    size={20}
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className="transition-transform duration-500 ease-out group-hover/benefit:scale-110 motion-reduce:transform-none sm:size-[22px]"
                  />
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="hidden text-[#94A3B8] transition-all duration-500 group-hover/benefit:translate-x-0.5 group-hover/benefit:-translate-y-0.5 group-hover/benefit:text-[#24558F] sm:block"
                />
              </div>

              {/* Title */}

              <h3 className="font-heading text-[13px] leading-tight font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover/benefit:text-primary sm:text-[15px]">
                {title}
              </h3>

              {/* Description */}

              <p className="mt-1.5 font-sans text-[12px] leading-[1.5] font-medium wrap-anywhere text-muted sm:text-[13px]">
                {description}
              </p>

              <p className="mt-1 hidden font-sans text-[12px] leading-relaxed font-medium text-muted sm:block">
                {detail}
              </p>

              {/* Bottom Link */}

              <div className="mt-auto flex items-center gap-1 pt-3">
                <span className="relative w-fit font-sans text-[11px] leading-tight font-bold text-[#24558F] transition-colors duration-300 group-hover/benefit:text-[#080F1B] sm:text-[12px]">
                  {link}

                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 rounded-full bg-[#3268A8] transition-transform duration-500 ease-out group-hover/benefit:scale-x-100"
                  />
                </span>
              </div>
            </Link>
          )
        )}
      </div>

      {/* ==========================================
        SECURE CHECKOUT
    ========================================== */}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
        <div className="flex items-center gap-2">
          <LockKeyhole
            size={15}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-[#24558F]"
          />

          <span className="font-sans text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-[#526176] uppercase">
            Secure Checkout
          </span>
        </div>

        <Link
          href="/legal/terms-and-conditions"
          className="group/terms inline-flex shrink-0 items-center gap-1 font-sans text-[12px] font-semibold whitespace-nowrap text-[#24558F] transition-colors duration-300 hover:text-[#080F1B] sm:text-[13px]"
        >
          Terms of Sale
          <ArrowUpRight
            size={14}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/terms:translate-x-0.5 group-hover/terms:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}

export default function ProductDetails({ product }: { product: Product }) {
  const variants = product.variants || [];

  const [variantIndex, setVariantIndex] = useState(product.defaultVariant ?? 0);
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  const addToCartRef = useRef<HTMLButtonElement>(null);
  const [showStickyCart, setShowStickyCart] = useState(false);

  useEffect(() => {
    const button = addToCartRef.current;
    if (!button) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const passedButton = entry.boundingClientRect.bottom <= 0;
        setShowStickyCart(!entry.isIntersecting && passedButton);
      },
      { threshold: 0 }
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, []);

  // ✅ ADD THIS NEW useEffect
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sticky-cart-offset",
      showStickyCart ? "70px" : "0px"
    );

    return () => {
      document.documentElement.style.removeProperty("--sticky-cart-offset");
    };
  }, [showStickyCart]);

  const { addItem } = useCart();

  useEffect(() => {
    setVariantIndex(product.defaultVariant ?? 0);
    setSelectedPack(1);
    setQuantity(1);
    setCartMessage("");
  }, [product.slug, product.defaultVariant]);

  useEffect(() => {
    if (!cartMessage) return;

    const id = setTimeout(() => setCartMessage(""), 3500);

    return () => clearTimeout(id);
  }, [cartMessage]);

  const variant = variants[variantIndex] || variants[0];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const unitPrice = Number(variant?.price ?? 0);
  const hasPrice = variant?.price != null && Number.isFinite(unitPrice);

  const bundleActive = Boolean(pack && quantity >= packSize);
  const discountPercent = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discountPercent) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const totalBottles = quantity;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const maxQuantity = Math.min(99, stock);

  const canAdd =
    hasPrice &&
    variant?.inStock !== false &&
    quantity >= 1 &&
    quantity <= maxQuantity;

  // Use product-specific specifications when available.
  // These fallback values are the specifications you supplied.
  // Replace them with the correct values for each product.
  const specifications = {
    casNumber: product.specifications?.casNumber ?? "137525-51-0",

    molecularWeight: product.specifications?.molecularWeight ?? "1419.5 g/mol",

    molecularFormula:
      product.specifications?.molecularFormula ?? "C62H98N16O22",

    strengths: product.specifications?.strengths ?? variant?.label ?? "10 MG",

    form: product.specifications?.form ?? "Lyophilised powder",

    container: product.specifications?.container ?? "Sealed glass vial",

    intendedUse:
      product.specifications?.intendedUse ?? "In-vitro research only",
  };

  const specificationRows = [
    {
      label: "CAS Number",
      value: specifications.casNumber,
    },
    {
      label: "Molecular Weight",
      value: specifications.molecularWeight,
    },
    {
      label: "Molecular Formula",
      value: specifications.molecularFormula,
    },
    {
      label: "Strengths",
      value: specifications.strengths,
    },
    {
      label: "Form",
      value: specifications.form,
    },
    {
      label: "Container",
      value: specifications.container,
    },
    {
      label: "Intended Use",
      value: specifications.intendedUse,
    },
  ];

  // Example:
  // coaPdf: "/certificates/product-coa.pdf"
  const certificatePdf = "/assets-p/certificate.pdf";

  const changeVariant = (index: number) => {
    setVariantIndex(index);
    setQuantity(selectedPack ?? 1);
  };

  const changePack = (size: number) => {
    setSelectedPack(size);
    setQuantity(size ?? 1);
  };
  const handleAddToCart = () => {
    if (!variant || !canAdd) {
      setCartMessage("Selected quantity is unavailable.");
      return;
    }

    try {
      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      setCartMessage("");
    } catch (error) {
      setCartMessage(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#1C1917]">
      <section className="px-4 pt-[calc(var(--header-offset,128px)+14px)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
            {/* Sticky Product Gallery */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <Gallery product={product} />
            </div>

            {/* Product Information */}
            <div className="min-w-0">
              <header>
                <h1 className="font-heading text-[clamp(28px,3.2vw,45px)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#181716]">
                  {product.name}
                </h1>
              </header>

              {/* Product Badges */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {[
                  {
                    icon: FlaskConical,
                    label: "PURITY ≥99%",
                    style: "border-emerald-200 bg-emerald-50 text-emerald-700",
                  },
                  {
                    icon: FileCheck2,
                    label: "Lot-linked COA",
                    style: "border-blue-200 bg-blue-50 text-blue-700",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Research use only",
                    style: "border-rose-200 bg-rose-50 text-rose-700",
                  },
                ].map(({ icon: Icon, label, style }) => (
                  <span
                    key={label}
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3.5 sm:py-2 sm:text-xs ${style}`}
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="hidden shrink-0 sm:block"
                    />

                    {label}
                  </span>
                ))}
              </div>

              {/* Testing Badge */}
              <Link
                href="/coa"
                className="group relative mt-4 inline-flex items-center gap-2.5 overflow-hidden rounded-[14px] border border-[#E8EBF6] bg-linear-to-br from-[#FAFBFF] via-[#F4F6FF] to-[#EEF0FB] px-3 py-2 shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#D4DDF0] hover:from-[#F5F8FF] hover:via-[#EEF2FC] hover:to-[#E6EAF8] hover:shadow-[0_6px_20px_rgba(15,23,42,0.07)] sm:gap-3.5 sm:rounded-[16px] sm:px-4 sm:py-2.5"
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

              {/* Strength & Price */}
              <div className="flex w-full items-end justify-between gap-4 pt-6">
                <div className="min-w-0 flex-1">
                  <Strengths
                    variants={variants}
                    index={variantIndex}
                    setIndex={changeVariant}
                  />
                </div>

                <p className="font-heading shrink-0 pb-1 text-right text-[clamp(21px,2vw,28px)] leading-none font-semibold tracking-tight whitespace-nowrap text-[#181716] tabular-nums">
                  {hasPrice ? money(totalPrice) : "Unavailable"}
                </p>
              </div>

              {/* Bundle Options */}
              <Packs
                product={product}
                price={unitPrice}
                selectedPack={selectedPack}
                setSelectedPack={changePack}
                stock={variant?.inStock === false ? 0 : stock}
              />

              {/* Purchase Actions */}
              <div className="mt-6">
                <div className="flex w-full min-w-0 items-center gap-2 sm:gap-3">
                  <div className="shrink-0">
                    <Quantity
                      value={quantity}
                      onChange={setQuantity}
                      max={maxQuantity}
                    />
                  </div>

                  <button
                    ref={addToCartRef}
                    type="button"
                    disabled={!canAdd}
                    onClick={handleAddToCart}
                    className="btn-primary h-12 min-w-0 flex-1 gap-2 px-2 text-[14px] sm:h-12 sm:gap-3 sm:px-4 sm:text-[15px]"
                  >
                    <ShoppingBag
                      size={17}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

                    {canAdd && (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-4 w-px shrink-0 bg-[#684b22]/30"
                        />

                        <span className="font-bold tabular-nums">
                          {money(totalPrice)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {cartMessage && (
                  <p
                    role="status"
                    className="mt-3 rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] px-4 py-3 text-xs font-semibold text-[#292622]"
                  >
                    {cartMessage}
                  </p>
                )}
              </div>
              <ProductBenefits />
            </div>
          </div>

          {/* Full Width Product Information */}
          <ProductInformation
            product={product}
            specificationRows={specificationRows}
          />
        </div>
      </section>

      {/* Best Sellers */}
      <BestSeller
        currentProduct={product}
        title="Research"
        highlight="Compounds"
        description="Explore more compounds for your research."
      />

      {/* Mobile Sticky Cart */}
      <div
        data-sticky-cart={showStickyCart ? "visible" : "hidden"}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E2DD] bg-white/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 lg:hidden ${
          showStickyCart
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        inert={!showStickyCart}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-[#68635D]">
              {variant?.label} · {totalBottles} bottles
            </p>

            <p className="font-heading text-xl font-semibold text-[#1C1917]">
              {hasPrice ? money(totalPrice) : "Unavailable"}
            </p>
          </div>

          <button
            type="button"
            disabled={!canAdd}
            onClick={handleAddToCart}
            className="btn-primary h-12 shrink-0 gap-2 px-4 text-[14px] disabled:cursor-not-allowed disabled:opacity-50 sm:gap-3 sm:px-5 sm:text-[15px]"
          >
            <ShoppingBag size={17} strokeWidth={1.8} className="shrink-0" />

            <span>{canAdd ? "Add to Cart" : "Unavailable"}</span>

            {canAdd && (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-px shrink-0 bg-[#684b22]/30"
                />

                <span className="font-bold tabular-nums">
                  {money(totalPrice)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
