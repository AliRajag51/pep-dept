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

  const preview = !record;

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

  /* ==========================================
   LABELED CONTENT CALCULATION
========================================== */

  const netContent = results.find(
    (result) => result.title === "Net Content"
  )?.value;

  const parseMg = (value?: string | null) => {
    const match = value?.trim().match(/^(\d+(?:\.\d+)?)\s*mg$/i);

    return match ? Number(match[1]) : null;
  };

  const labeledMg = parseMg(strength);
  const measuredMg = parseMg(netContent);

  const labeledContent =
    labeledMg !== null && labeledMg > 0 && measuredMg !== null
      ? (measuredMg / labeledMg) * 100
      : null;

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-linear-to-br from-white via-[#FDFDFF] to-[#F7F8FE] p-5 shadow-[0_3px_14px_rgba(15,23,42,0.035)] transition-all duration-500 ease-out hover:border-[#B8CDE8] hover:shadow-[0_10px_28px_rgba(36,85,143,0.09)] motion-safe:hover:-translate-y-1 sm:rounded-[28px] sm:p-6">
      {/* ==========================================
        PRODUCT HEADER
    ========================================== */}

      <Link
        href={`/products/${product.slug}`}
        className="group/product flex min-w-0 items-center gap-3.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {/* Product Image */}

        <div className="relative flex size-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[17px] border border-[#E2E8F3] bg-[#F1F4FC] transition-all duration-500 group-hover/product:border-[#B8CDE8] sm:size-[60px] sm:rounded-[19px]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="60px"
              className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover/product:scale-110"
            />
          ) : (
            <FlaskConical
              size={25}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[#7399C9]"
            />
          )}
        </div>

        {/* Product Information */}

        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-[19px] leading-tight font-extrabold tracking-[-0.04em] wrap-anywhere text-[#080F1B] transition-colors duration-300 group-hover/product:text-[#24558F] sm:text-[21px]">
            {product.name}
          </h3>

          {strength && (
            <p className="mt-1 font-sans text-[14px] leading-tight font-medium text-muted sm:text-[15px]">
              {strength}
            </p>
          )}
        </div>
      </Link>

      {/* ==========================================
        ANALYTICAL SUMMARY
    ========================================== */}

      <div className="mt-6 flex items-end justify-between gap-3">
        {/* HPLC Purity */}

        <div className="min-w-0">
          <p className="font-heading text-[34px] leading-none font-extrabold tracking-[-0.055em] text-[#080F1B] tabular-nums sm:text-[38px]">
            {purity !== null ? (
              <>
                {purity.toFixed(2)}
                <span className="text-[27px] sm:text-[30px]">%</span>
              </>
            ) : (
              "—"
            )}
          </p>

          <p className="mt-2 font-sans text-[13px] leading-none font-medium text-muted sm:text-[14px]">
            HPLC purity
          </p>
        </div>

        {/* Labeled Content */}

        <div className="min-w-0 text-right">
          <p className="font-heading text-[18px] leading-none font-extrabold tracking-[-0.035em] text-[#24558F] tabular-nums sm:text-[20px]">
            {labeledContent !== null
              ? `${labeledContent.toFixed(1)}%`
              : netContent || "—"}
          </p>

          <p className="mt-2 font-sans text-[13px] leading-none font-medium text-muted sm:text-[14px]">
            {labeledContent !== null ? "of labeled content" : "Net content"}
          </p>
        </div>
      </div>

      {/* ==========================================
        LOT AND TEST DATE
    ========================================== */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <p className="font-sans text-[13px] font-medium text-muted sm:text-[14px]">
          Lot{" "}
          <span className="font-mono text-[12px] font-semibold text-[#173D70] sm:text-[13px]">
            {lot || "—"}
          </span>
        </p>

        <p className="font-sans text-[13px] font-medium text-muted tabular-nums sm:text-[14px]">
          Tested{" "}
          <span className="font-medium text-[#34445C]">
            {testDate ? formatTestDate(testDate) : "—"}
          </span>
        </p>
      </div>

      {/* ==========================================
        EXPANDABLE TEST RESULTS
    ========================================== */}

      <div className="mt-4 overflow-hidden rounded-[20px] border border-[#DFE7F4] bg-[#F3F6FD] transition-colors duration-300 hover:border-[#B8CDE8]">
        {/* Dropdown Trigger */}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={`results-${item.key}`}
          className="flex min-h-[46px] w-full items-center justify-between gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#DCE9FA] text-[#24558F]">
              <FileCheck2 size={13} strokeWidth={1.8} aria-hidden="true" />
            </span>

            <span className="font-sans text-[14px] font-bold tracking-[-0.015em] text-[#101D30]">
              {reportedCount} results on this certificate
            </span>
          </span>

          <ChevronDown
            size={17}
            strokeWidth={1.8}
            aria-hidden="true"
            className={`shrink-0 text-[#24558F] transition-transform duration-300 ease-out motion-reduce:transition-none ${
              expanded ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* Expandable Content */}

        <div
          id={`results-${item.key}`}
          aria-hidden={!expanded}
          className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <dl className="mx-4 divide-y divide-[#E1E8F3] border-t border-[#DCE5F3] pb-2">
              {results.map(({ title, method, value }, index) => (
                <div
                  key={title}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  {/* Test Name */}

                  <dt className="min-w-0 font-sans text-[14px] leading-snug font-medium text-[#526176]">
                    {title}

                    {method && (
                      <span className="ml-1 text-[12px] text-[#64748B]">
                        ({method})
                      </span>
                    )}
                  </dt>

                  {/* Test Value */}

                  <dd
                    className={`max-w-[55%] text-right font-sans text-[14px] leading-snug font-bold wrap-anywhere tabular-nums ${
                      index >= 3 ? "text-[#24558F]" : "text-[#080F1B]"
                    }`}
                  >
                    {value || "—"}
                  </dd>
                </div>
              ))}

              {/* Laboratory */}

              {laboratory && (
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="font-sans text-[14px] font-medium text-[#526176]">
                    Laboratory
                  </dt>

                  <dd className="max-w-[60%] text-right font-sans text-[14px] leading-snug font-bold text-[#080F1B]">
                    {laboratory}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>

      {/* ==========================================
        SINGLE CERTIFICATE BUTTON
    ========================================== */}

      <div className="mt-auto pt-4">
        {pdfUrl ? (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View certificate for ${product.name}`}
            className="btn-primary h-12! w-full gap-2! text-[15px]!"
          >
            <FileCheck2 size={18} strokeWidth={1.8} aria-hidden="true" />

            <span>View COA</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="btn-primary h-12! w-full gap-2! text-[15px]!"
          >
            <FileCheck2 size={18} strokeWidth={1.8} aria-hidden="true" />

            <span>Request Certificate</span>
          </Link>
        )}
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
        className="relative isolate bg-transparent px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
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
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#647D9F] transition-colors duration-300 group-focus-within/search:text-[#24558F] sm:left-5"
              />

              <input
                id="coa-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search product or lot number..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#DCE5F3] bg-[#F1F5FC] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#080F1B] shadow-[0_2px_6px_rgba(15,23,42,0.025)] transition-all duration-300 outline-none placeholder:text-[#748399] hover:border-[#B8C8DE] focus:border-[#3268A8] focus:bg-[#F8FAFF] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6F3] bg-white text-[#173D70] transition-all duration-300 hover:border-[#B8CDE8] hover:bg-[#E5EEF9] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <X size={15} strokeWidth={1.8} aria-hidden="true" />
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
              triggerClassName="h-12! rounded-full! border-[#DCE5F3]! bg-[#F1F5FC]! px-5! text-[#101D30]! hover:border-[#B8C8DE]! sm:h-[52px]!"
              dropdownClassName="rounded-[20px]! border-[#E1E7F3]! bg-[#FAFBFF]! shadow-[0_12px_32px_rgba(15,23,42,0.08)]!"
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

          <div className="mt-5 mb-6 flex min-h-9 flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 sm:mb-7">
            <p
              aria-live="polite"
              className="font-sans text-[14px] font-medium text-muted"
            >
              Showing{" "}
              <strong className="font-bold text-[#080F1B]">
                {filtered.length}
              </strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </p>

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F3] bg-[#EEF4FC] px-3.5 py-2 font-sans text-xs font-semibold text-[#173D70] transition-all duration-300 hover:border-[#B8CDE8] hover:bg-[#E5EEF9] active:scale-95"
              >
                <X size={14} strokeWidth={1.8} aria-hidden="true" />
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

            <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#E1E7F3] bg-linear-to-br from-[#F8FAFE] via-[#F3F6FD] to-[#EFEDFA] px-5 py-12 text-center">
              <span className="flex size-[72px] items-center justify-center rounded-[22px] border border-[#D6E2F2] bg-linear-to-br from-[#F8FBFF] to-[#E5EEF9] shadow-[0_5px_14px_rgba(36,85,143,0.05)]">
                <FileSearch
                  size={32}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#24558F]"
                />
              </span>

              <h3 className="mt-5 font-heading text-[26px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B] sm:text-[32px]">
                No records <span className="">found.</span>
              </h3>

              <p className="mt-2.5 font-sans text-[15px] leading-relaxed font-medium text-muted">
                Try another product name or lot number.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-6 h-12! px-7! text-sm!"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* ==========================================
            DOCUMENTATION NOTICE
        ========================================== */}

          <aside className="relative isolate mt-9 flex flex-col gap-5 overflow-hidden rounded-[24px] border border-[#E1E7F3] bg-[linear-gradient(115deg,#F3F7FD_0%,#EEF3FC_50%,#EFEDFA_100%)] p-5 sm:flex-row sm:items-center sm:p-6 lg:mt-12 lg:rounded-[28px] lg:p-7">
            <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#DCE6F3] bg-white/85 text-[#24558F] shadow-[0_3px_10px_rgba(36,85,143,0.05)] sm:size-14">
                <FileCheck2 size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-[18px] font-bold tracking-[-0.035em] text-[#080F1B] sm:text-[21px]">
                  Need a specific certificate?
                </h3>

                <p className="mt-1.5 max-w-2xl font-sans text-[14px] leading-relaxed font-medium text-muted sm:text-[15px]">
                  Contact our team with your product name and lot number for
                  assistance.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group/contact inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#CBD9ED] bg-white/85 px-6 font-sans text-[14px] font-bold whitespace-nowrap text-[#173D70] shadow-[0_3px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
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

          <p className="mx-auto mt-6 max-w-3xl text-center font-sans text-[13px] leading-relaxed font-medium text-muted">
            Refer to the original certificate for assay methods, specifications
            and reporting limits. Always match the lot number printed on your
            vial.
          </p>
        </div>
      </section>
    </main>
  );
}
