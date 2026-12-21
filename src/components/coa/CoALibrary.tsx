"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  ArrowUpRight,
  FileCheck2,
  FileSearch,
  FlaskConical,
  CalendarDays,
  Microscope,
  BadgeCheck,
  ArrowRight,
  ScanLine,
  ChevronDown,
} from "lucide-react";

import { products } from "@/data/products";
import { coaRecords } from "@/data/coa-records";

import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

/* ==========================================
   TYPES
========================================== */

interface TestResult {
  name: string;
  value: string;
  status?: string;
}

interface Certificate {
  lot: string;
  purity?: number | string | null;
  testDate?: string;
  accession?: string;
  laboratory?: string;
  pdfUrl?: string | null;
  demo?: boolean;
  results?: TestResult[];
}

/* ==========================================
   TESTING PARAMETERS
========================================== */

const testingParameters = [
  {
    title: "Identity",
    method: "LC-MS",
    keys: ["identity", "identification"],
  },
  {
    title: "Purity",
    method: "HPLC-UV",
    keys: ["purity", "hplc"],
  },
  {
    title: "Net Content",
    method: "",
    keys: ["net content", "mass", "measured content"],
  },
  {
    title: "Endotoxin",
    method: "",
    keys: ["endotoxin", "endotoxins"],
  },
  {
    title: "Microbial",
    method: "PCR",
    keys: ["microbial", "microbiology", "pcr"],
  },
  {
    title: "Heavy Metals",
    method: "",
    keys: ["heavy metal", "heavy metals"],
  },
  {
    title: "Fentanyl",
    method: "",
    keys: ["fentanyl"],
  },
];

/* ==========================================
   CERTIFICATE HELPERS
========================================== */

const certificates: Record<string, Certificate> = coaRecords;

function getPurity(value?: number | string | null) {
  if (value == null) return null;

  const number = Number.parseFloat(String(value));

  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function getTestResult(record: Certificate | null, keys: string[]) {
  if (!record?.results?.length) return null;

  const result = record.results.find((result) => {
    const name = result.name.toLowerCase().trim();

    return keys.some((key) => name.includes(key));
  });

  return result?.value?.trim() || null;
}

function formatTestDate(value?: string) {
  if (!value) return "Pending";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/* ==========================================
   CERTIFICATE CATALOG
========================================== */

const catalog = products
  .filter((product) => product.active !== false)
  .flatMap((product) =>
    (product.variants?.length ? product.variants : [null]).map(
      (variant, variantIndex) => {
        const variantId = variant?.id;

        const certificate =
          variantId != null
            ? (certificates[`${product.slug}:${variantId}`] ??
              certificates[String(variantId)])
            : certificates[product.slug];

        const record = certificate && !certificate.demo ? certificate : null;

        return {
          key: `${product.slug}-${variantId ?? variantIndex}`,
          product,
          variant,
          record,
        };
      }
    )
  );

/* ==========================================
   CATEGORIES
========================================== */

const categories = [
  ...new Set(
    catalog
      .map(({ product }) => product.category)
      .filter((category): category is string => Boolean(category))
  ),
];

/* ==========================================
   CERTIFICATE CARD
========================================== */

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  const [expanded, setExpanded] = useState(false);

  const strength = variant?.label || variant?.strength || "";

  /* ==========================================
     PREVIEW DATA
  ========================================== */

  const preview = !record && process.env.NODE_ENV === "development";

  const previewRecords = [
    {
      lot: "EX-1299",
      purity: 99.95,
      date: "2026-11-26",
    },
    {
      lot: "EX-1279",
      purity: 99.89,
      date: "2026-11-07",
    },
    {
      lot: "EX-1145",
      purity: 99.92,
      date: "2026-10-18",
    },
    {
      lot: "EX-1032",
      purity: 99.96,
      date: "2026-09-04",
    },
  ];

  const previewIndex =
    Array.from(item.key).reduce(
      (total, character) => total + character.charCodeAt(0),
      0
    ) % previewRecords.length;

  const sample = previewRecords[previewIndex];

  const purity = preview
    ? sample.purity
    : getPurity(record?.purity ?? getTestResult(record, ["purity"]));

  const lot = preview ? sample.lot : record?.lot;

  const laboratory = preview ? "Example Analytical Lab" : record?.laboratory;

  const testDate = preview ? sample.date : record?.testDate;

  const pdfUrl = record?.pdfUrl?.trim();

  /* ==========================================
     TEST RESULTS
  ========================================== */

  const previewResults: Record<string, string> = {
    Identity: product.name,
    Purity: `${sample.purity.toFixed(2)}%`,
    "Net Content": strength || "10.67 mg",
    Endotoxin: "Pass",
    Microbial: "No DNA detected",
    "Heavy Metals": "Not detected",
    Fentanyl: "Not detected",
  };

  const results = testingParameters.map((parameter) => {
    const result = getTestResult(record, parameter.keys);

    return {
      ...parameter,
      value: preview
        ? previewResults[parameter.title]
        : parameter.title === "Purity" && purity !== null
          ? `${purity.toFixed(2)}%`
          : result,
    };
  });

  const reportedCount = results.filter((result) => result.value).length;

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#E9DFCE] bg-[#FFFDF9] shadow-[0_4px_16px_rgba(112,80,30,0.045)] transition-all duration-500 ease-out hover:border-[#D4B47E] hover:shadow-[0_12px_30px_rgba(112,80,30,0.10)] motion-safe:hover:-translate-y-1 sm:rounded-[25px]">
      {/* ==========================================
          DARK PRODUCT HEADER
      ========================================== */}

      <div className="relative isolate flex items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)] px-4 py-3 sm:px-5 sm:py-3.5">
        {/* Ambient Light */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-14 -z-10 size-[230px] rounded-full bg-[radial-gradient(circle,rgba(222,184,119,0.17)_0%,transparent_70%)] transition-transform duration-700 group-hover:scale-125"
        />

        {/* Scientific Texture */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(232,205,157,0.14)_0.7px,transparent_0.7px)] [background-size:14px_14px] [mask-image:linear-gradient(to_left,black,transparent_85%)]"
        />

        {/* Product Details */}

        <div className="min-w-0 flex-1">
          <Link
            href={`/products/${product.slug}`}
            className="block w-fit max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C58E]"
          >
            <h3 className="font-heading text-[20px] leading-tight font-extrabold tracking-[-0.04em] wrap-anywhere text-[#FFF9EF] transition-colors duration-300 hover:text-[#EAC993] sm:text-[22px]">
              {product.name}
            </h3>
          </Link>

          {/* Strength and Lot */}

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {strength && (
              <span className="inline-flex items-center justify-center rounded-full border border-[#E5C58E]/25 bg-[#E5C58E]/10 px-2.5 py-1 font-sans text-[12px] leading-none font-bold text-[#EAC993]">
                {strength}
              </span>
            )}

            {lot && (
              <span className="inline-flex min-w-0 items-center gap-1.5 font-sans text-[12px] font-medium text-[#D5C9B7]">
                <ScanLine
                  size={14}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="shrink-0 text-[#D4B47E]"
                />

                <span className="font-mono wrap-anywhere">{lot}</span>
              </span>
            )}
          </div>
        </div>

        {/* Product Image */}

        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#E5C58E]/30 bg-[#F8F3EA] shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-all duration-500 group-hover:border-[#E5C58E]/60 sm:size-[72px] sm:rounded-[16px]"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 640px) 72px, 64px"
              className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.08]"
            />
          ) : (
            <FlaskConical
              size={26}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[#A48250]"
            />
          )}
        </Link>
      </div>

      {/* ==========================================
          CERTIFICATE BODY
      ========================================== */}

      <div className="flex flex-1 flex-col px-5 pt-4 pb-5 sm:px-6 sm:pb-6 bg-white">
        {/* ==========================================
            PURITY
        ========================================== */}

        {purity !== null && (
          <div className="mb-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FlaskConical
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="text-[#A48250]"
                />

                <span className="font-heading text-[14px] font-bold tracking-[-0.025em] text-[#352B1D]">
                  Purity
                </span>

                <span className="font-sans text-[11px] font-medium text-[#81735E]">
                  HPLC-UV
                </span>
              </div>

              <span className="text-[#352B1D] font-heading text-[28px] leading-none font-extrabold tracking-[-0.055em]tabular-nums sm:text-[30px]">
                {purity.toFixed(2)}
                <span className="text-[19px]">%</span>
              </span>
            </div>
          </div>
        )}

        {/* ==========================================
            LABORATORY DETAILS
        ========================================== */}

        <dl className="divide-y divide-[#EEE6D8] border-t border-[#EEE6D8]">
          {laboratory && (
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="flex shrink-0 items-center gap-2 font-sans text-[13px] font-medium text-[#746B5E]">
                <Microscope
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="text-[#A48250]"
                />
                Laboratory
              </dt>

              <dd className="min-w-0 text-right font-sans text-[13px] font-bold wrap-anywhere text-[#352B1D]">
                {laboratory}
              </dd>
            </div>
          )}

          {testDate && (
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="flex shrink-0 items-center gap-2 font-sans text-[13px] font-medium text-[#746B5E]">
                <CalendarDays
                  size={16}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="text-[#A48250]"
                />
                Test Date
              </dt>

              <dd className="text-right font-sans text-[13px] font-bold text-[#352B1D] tabular-nums">
                {formatTestDate(testDate)}
              </dd>
            </div>
          )}
        </dl>

        {/* ==========================================
            EXPANDABLE TEST RESULTS
        ========================================== */}

        <div
          className={`mt-1 overflow-hidden rounded-[15px] border transition-all duration-500 ${
            expanded
              ? "border-[#DFC79D] bg-[#FCF7ED]"
              : "border-[#EDE3D1] bg-[#FAF5EB] hover:border-[#DCC297]"
          }`}
        >
          {/* Dropdown Trigger */}

          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={`results-${item.key}`}
            onClick={() => setExpanded((previous) => !previous)}
            className="group/results flex min-h-12 w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors duration-300 hover:bg-[#F7EEDC] focus-visible:outline-2 focus-visible:outline-[#A48250] focus-visible:outline-inset"
          >
            <span className="flex min-w-0 items-center gap-2">
              <FileCheck2
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
                className="shrink-0 text-[#98713B]"
              />

              <span className="font-heading text-[14px] font-bold tracking-[-0.025em] text-[#352B1D]">
                {reportedCount > 0 ? "Test Results" : "Testing Parameters"}
              </span>

              {/* Result Count */}

              <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#E5D0A9] bg-[#F3E3C6] px-2 py-1 font-sans text-[10px] leading-none font-bold text-[#765221] tabular-nums">
                {reportedCount > 0
                  ? `${reportedCount}/${testingParameters.length}`
                  : `${testingParameters.length} Tests`}
              </span>
            </span>

            {/* Dropdown Arrow */}

            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                expanded
                  ? "border-[#D4B47E] bg-[#E9D0A5] text-[#49371F]"
                  : "border-[#E9DCC3] bg-[#FFFDF9] text-[#896531] group-hover/results:border-[#D9B77F]"
              }`}
            >
              <ChevronDown
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
                className={`transition-transform duration-500 ease-out ${
                  expanded ? "rotate-180" : "rotate-0"
                }`}
              />
            </span>
          </button>

          {/* Smooth Dropdown */}

          <div
            id={`results-${item.key}`}
            aria-hidden={!expanded}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              expanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <dl className="mx-3.5 divide-y divide-[#E9DFCE] border-t border-[#E5D5B8] pb-1">
                {results.map(({ title, method, value }, index) => (
                  <div
                    key={title}
                    className={`flex items-center justify-between gap-2 py-2.5 transition-all duration-300 motion-reduce:transition-none ${
                      expanded
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-1 opacity-0"
                    }`}
                    style={{
                      transitionDelay: expanded ? `${index * 30}ms` : "0ms",
                    }}
                  >
                    <dt className="min-w-0 font-sans text-[14px] leading-snug font-medium tracking-[-0.015em] text-[#51432E]">
                      {title}

                      {method && (
                        <span className="ml-1 text-[12px] font-medium text-[#81735E]">
                          ({method})
                        </span>
                      )}
                    </dt>

                    <dd
                      className={`max-w-[52%] text-right font-sans text-[14px] leading-snug font-bold tracking-[-0.015em] wrap-anywhere tabular-nums ${
                        index >= 3 ? "text-[#896531]" : "text-[#29251F]"
                      }`}
                    >
                      {value || "—"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* ==========================================
            CERTIFICATE ACTION
        ========================================== */}

        <div className="mt-auto pt-4">
          {pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${product.name}`}
              className="btn-primary h-11! w-full text-[14px]!"
            >
              View Certificate
              <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/contact"
              className="group/request inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E2C99E] bg-linear-to-br from-[#EAD1A7] via-[#E1BF89] to-[#D4AA6E] px-4 font-sans text-[14px] font-bold text-[#35250F] shadow-[0_3px_8px_rgba(137,100,42,0.08)] transition-all duration-300 hover:shadow-[0_5px_16px_rgba(137,100,42,0.16)] active:scale-[0.98]"
            >
              Request Certificate
              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/request:translate-x-0.5 group-hover/request:-translate-y-0.5"
              />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   COA LIBRARY
========================================== */

export default function CoALibrary({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

  /* ==========================================
     SEARCH AND FILTER
  ========================================== */

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return catalog.filter(({ product, variant, record }) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesQuery = [
        product.name,
        product.slug,
        product.category,
        variant?.label,
        variant?.strength,
        record?.lot,
        record?.laboratory,
        record?.accession,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <main className="min-h-screen bg-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="Certificates of"
        highlight="Analysis."
        description="Match the lot on your vial to its laboratory report."
        variant="coa"
      />

      {/* ==========================================
          CERTIFICATE LIBRARY
      ========================================== */}

      <section
        aria-labelledby="coa-library-heading"
        className="relative isolate bg-linear-to-b from-white via-[#FFFDFA] to-white px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          <h2 id="coa-library-heading" className="sr-only">
            Certificate Library
          </h2>

          {/* ==========================================
              SEARCH AND FILTERS
          ========================================== */}

          <div className="relative z-30 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            {/* Search */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[460px]">
              <label htmlFor="coa-search" className="sr-only">
                Search certificates
              </label>

              <Search
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#9A8057] transition-colors duration-300 group-focus-within/search:text-[#896531] sm:left-5"
              />

              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product or lot number..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#E9E2D6] bg-[#FFFDF9] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#29251F] shadow-[0_2px_6px_rgba(112,80,30,0.025)] transition-all duration-300 outline-none placeholder:text-[#8D8271] hover:border-[#DCC7A3] focus:border-[#C6A36A] focus:bg-white focus:shadow-[0_0_0_4px_rgba(198,163,106,0.09)] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#EDE5D8] bg-white text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#FAF4E9] active:scale-95"
                >
                  <X size={15} strokeWidth={1.8} />
                </button>
              )}
            </div>

            {/* Category Filter */}

            <CustomSelect
              id="coa-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              placeholder="All Categories"
              className="w-full sm:w-[235px] sm:shrink-0"
              triggerClassName="h-12! rounded-full! border-[#E9E2D6]! bg-[#FFFDF9]! px-5! text-[#49371F]! sm:h-[52px]!"
              dropdownClassName="rounded-[20px]! border-[#E9DFCE]! bg-white! shadow-[0_12px_32px_rgba(112,80,30,0.08)]!"
              options={[
                {
                  value: "all",
                  label: "All Categories",
                },
                ...categories.map((name) => ({
                  value: name,
                  label: name,
                })),
              ]}
            />
          </div>

          {/* ==========================================
              RESULTS INFORMATION
          ========================================== */}

          <div className="mt-5 mb-6 flex min-h-9 flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DE] pb-4 sm:mb-7">
            <p
              aria-live="polite"
              className="font-sans text-[14px] font-medium text-[#746B5E]"
            >
              Showing{" "}
              <strong className="font-bold text-[#352B1D]">
                {filtered.length}
              </strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE2CF] bg-[#FCF8F0] px-3.5 py-2 font-sans text-xs font-semibold text-[#76572B] transition-all duration-300 hover:border-[#D9B77F] hover:bg-[#F8EEDC]"
              >
                <X size={14} strokeWidth={1.8} />
                Clear Filters
              </button>
            )}
          </div>

          {/* ==========================================
              CERTIFICATE GRID
          ========================================== */}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            /* ==========================================
                EMPTY SEARCH STATE
            ========================================== */

            <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#EDE5D8] bg-linear-to-b from-white via-[#FFFCF7] to-white px-5 py-12 text-center">
              <span className="flex size-[72px] items-center justify-center rounded-[22px] border border-[#EDE0C8] bg-[#FCF7EE] shadow-[0_5px_14px_rgba(137,100,42,0.05)]">
                <FileSearch
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#896531]"
                />
              </span>

              <h3 className="mt-5 font-heading text-[26px] leading-tight font-bold tracking-[-0.045em] text-[#211D18] sm:text-[32px]">
                No records{" "}
                <span className="bg-linear-to-r from-[#805C2C] via-[#A68049] to-[#896531] bg-clip-text text-transparent">
                  found.
                </span>
              </h3>

              <p className="mt-2.5 font-sans text-[15px] leading-relaxed font-medium text-[#746B5E]">
                Try another product name or lot number.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-6 h-12 px-7 text-sm"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* ==========================================
              DOCUMENTATION NOTICE
          ========================================== */}

          <aside className="relative isolate mt-9 flex flex-col gap-5 overflow-hidden rounded-[24px] border border-[#EDE5D8] bg-linear-to-r from-[#FFFDFA] via-[#FCF8F0] to-[#FFFDFA] p-5 sm:flex-row sm:items-center sm:p-6 lg:mt-12 lg:rounded-[28px] lg:p-7">
            {/* Background Texture */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(153,115,58,0.12)_0.8px,transparent_0.8px)] [background-size:15px_15px] [mask-image:linear-gradient(to_right,transparent_45%,black_100%)]"
            />

            <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#EDE0C8] bg-white text-[#896531] shadow-[0_3px_10px_rgba(137,100,42,0.04)] sm:size-14">
                <FileCheck2 size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-[18px] font-bold tracking-[-0.035em] text-[#29251F] sm:text-[21px]">
                  Need a specific certificate?
                </h3>

                <p className="mt-1.5 max-w-2xl font-sans text-[14px] leading-relaxed font-medium text-[#746B5E] sm:text-[15px]">
                  Contact our team with your product name and lot number for
                  assistance.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group/contact inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#E2D0AE] bg-white px-6 font-sans text-[14px] font-bold whitespace-nowrap text-[#65491F] shadow-[0_3px_8px_rgba(137,100,42,0.04)] transition-all duration-300 hover:border-[#C6A36A] hover:bg-[#FAF2E3] active:scale-[0.98] sm:w-auto"
            >
              Contact Us
              <ArrowRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/contact:translate-x-1"
              />
            </Link>
          </aside>

          {/* Certificate Disclaimer */}

          <p className="mx-auto mt-6 max-w-3xl text-center font-sans text-[13px] leading-relaxed font-medium text-[#746B5E]">
            Refer to the original certificate for assay methods, specifications
            and reporting limits. Always match the lot number printed on your
            vial.
          </p>
        </div>
      </section>
    </main>
  );
}
