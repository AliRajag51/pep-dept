"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  FileCheck2,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

import { coaRecords } from "@/data/coa-records";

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
  pdfUrl: string | null;
  demo?: boolean;
  productName?: string;
  name?: string;
  purity?: number | string;
  laboratory?: string;
  lab?: string;
  measured?: string;
  netContent?: string;
  completed?: string;
  testDate?: string;
  date?: string;
  accession?: string;
  results?: TestResult[];
  example?: boolean;
}

/* ==========================================
   EXAMPLE CERTIFICATES

   Displayed only when no published
   Pep Dept. certificates are available.
========================================== */

const exampleCertificates: Certificate[] = [
  {
    productName: "Tesamorelin",
    lot: "2611251299",
    purity: 99.95,
    netContent: "10.67 mg",
    laboratory: "Freedom Diagnostics",
    testDate: "Nov 26, 2026",
    pdfUrl:
      "https://rivnresearch.com/wp-content/uploads/2026/11/CoA-2611251299.pdf",
    example: true,

    results: [
      {
        name: "Identity",
        value: "Tesamorelin",
        status: "Confirmed",
      },
      {
        name: "Purity",
        value: "99.95%",
        status: "Reported",
      },
      {
        name: "Net content",
        value: "10.67 mg",
        status: "Reported",
      },
      {
        name: "Endotoxin",
        value: "Pass",
      },
      {
        name: "Microbial",
        value: "No DNA detected",
      },
      {
        name: "Heavy metals",
        value: "Not detected",
      },
      {
        name: "Fentanyl",
        value: "Not detected",
      },
    ],
  },
  {
    productName: "Tesamorelin",
    lot: "Ts-10-453",
    purity: 99.89,
    netContent: "13.15 mg",
    laboratory: "Freedom Diagnostics",
    testDate: "Sep 4, 2026",
    pdfUrl: null,
    example: true,

    results: [
      {
        name: "Identity",
        value: "Tesamorelin",
        status: "Confirmed",
      },
      {
        name: "Purity",
        value: "99.89%",
        status: "Reported",
      },
      {
        name: "Net content",
        value: "13.15 mg",
        status: "Reported",
      },
      {
        name: "Endotoxin",
        value: "Pass",
      },
      {
        name: "Microbial",
        value: "No DNA detected",
      },
      {
        name: "Heavy metals",
        value: "Not detected",
      },
    ],
  },
];

/* ==========================================
   SEVEN TESTING PARAMETERS
========================================== */

const testingParameters = [
  {
    title: "Identity",
    method: "LC-MS",
    keywords: ["identity", "identification"],
  },
  {
    title: "Purity",
    method: "HPLC-UV",
    keywords: ["purity"],
  },
  {
    title: "Net Content",
    method: "Measured quantity",
    keywords: ["net content", "net weight", "quantity"],
  },
  {
    title: "Endotoxin",
    method: "Endotoxin screening",
    keywords: ["endotoxin"],
  },
  {
    title: "Microbial",
    method: "PCR",
    keywords: ["microbial", "pcr"],
  },
  {
    title: "Heavy Metals",
    method: "Contaminant screening",
    keywords: ["heavy metal"],
  },
  {
    title: "Fentanyl",
    method: "Contamination screening",
    keywords: ["fentanyl"],
  },
];

/* ==========================================
   HELPERS
========================================== */

function normalizeLot(value: string) {
  return value.trim().toLowerCase();
}

function getPurity(value?: number | string) {
  if (value == null) return null;

  const number = Number.parseFloat(String(value));

  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function getResult(certificate: Certificate, keywords: string[]) {
  return certificate.results?.find((result) =>
    keywords.some((keyword) => result.name.toLowerCase().includes(keyword))
  );
}

function getCertificateDate(certificate: Certificate) {
  return (
    certificate.completed || certificate.testDate || certificate.date || ""
  );
}

/* ==========================================
   VERIFICATION CENTER
========================================== */

export default function VerificationCenter() {
  const [lotNumber, setLotNumber] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);

  const [error, setError] = useState("");

  const [matchedLot, setMatchedLot] = useState("");

  /* ==========================================
     PUBLISHED CERTIFICATES
  ========================================== */

  const publishedCertificates = useMemo(() => {
    const records: Certificate[] = Object.values(coaRecords);

    const unique = new Map<string, Certificate>();

    records.forEach((record) => {
      if (!record?.lot || !record.pdfUrl || record.demo) {
        return;
      }

      const key = `${normalizeLot(record.lot)}:${record.pdfUrl}`;

      if (!unique.has(key)) {
        unique.set(key, record);
      }
    });

    return Array.from(unique.values()).sort((a, b) => {
      const dateA = Date.parse(getCertificateDate(a)) || 0;
      const dateB = Date.parse(getCertificateDate(b)) || 0;

      return dateB - dateA;
    });
  }, []);

  const isExample = publishedCertificates.length === 0;

  const certificates = isExample ? exampleCertificates : publishedCertificates;

  const activeCertificate = certificates[activeIndex] ?? certificates[0];

  /* ==========================================
     CERTIFICATE VALUES
  ========================================== */

  if (!activeCertificate) return null;

  const purity = getPurity(
    activeCertificate.purity ?? getResult(activeCertificate, ["purity"])?.value
  );

  const laboratory =
    activeCertificate.laboratory || activeCertificate.lab || "See report";

  const measured =
    activeCertificate.measured ||
    activeCertificate.netContent ||
    getResult(activeCertificate, ["net content", "net weight"])?.value ||
    "See report";

  const completed = getCertificateDate(activeCertificate) || "See report";

  const productName =
    activeCertificate.productName ||
    activeCertificate.name ||
    getResult(activeCertificate, ["identity"])?.value ||
    "Research Compound";

  /* ==========================================
     TEST RESULTS
  ========================================== */

  const reports = testingParameters.map((parameter) => {
    const result = getResult(activeCertificate, parameter.keywords);

    let value = result?.value || "";

    if (parameter.title === "Purity" && purity !== null) {
      value = `${purity.toFixed(2)}%`;
    }

    if (parameter.title === "Net Content" && measured !== "See report") {
      value = measured;
    }

    return {
      ...parameter,
      value: value || "Not reported",
      status: result?.status || "",
      available: Boolean(value),
    };
  });

  const reportedTests = reports.filter((report) => report.available).length;

  /* ==========================================
     BATCH NAVIGATION
  ========================================== */

  const changeCertificate = (direction: number) => {
    setActiveIndex(
      (previous) =>
        (previous + direction + certificates.length) % certificates.length
    );

    setMatchedLot("");
    setError("");
    setLotNumber("");
  };

  /* ==========================================
     VERIFY LOT
  ========================================== */

  const handleVerify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = normalizeLot(lotNumber);

    setError("");
    setMatchedLot("");

    if (!value) {
      setError("Please enter a lot number.");
      return;
    }

    const index = publishedCertificates.findIndex(
      (certificate) => normalizeLot(certificate.lot) === value
    );

    if (index === -1) {
      setError(
        isExample
          ? "No Pep Dept. certificates are currently published."
          : "No matching certificate found. Please check your lot number."
      );

      return;
    }

    setActiveIndex(index);

    setMatchedLot(publishedCertificates[index]?.lot || lotNumber);

    if (window.innerWidth < 1024) {
      document.getElementById("certificate-preview")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      aria-labelledby="verification-heading"
      className="relative isolate overflow-hidden  px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div
        data-aos="fade-up"
        className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[26px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] px-5 py-7 shadow-[0_8px_35px_rgba(15,23,42,0.045)] sm:rounded-[34px] sm:px-9 sm:py-10 lg:rounded-[38px] lg:px-12 lg:py-12 xl:px-14"
      >
        {/* ==========================================
          LIGHT BLUE BACKGROUND
      ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#D8E6FA_0%,transparent_48%)] opacity-45"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,#E5EEF9_0%,transparent_45%)] opacity-35"
        />

        {/* ==========================================
          TOP LAYOUT
      ========================================== */}

        <div className="grid min-w-0 items-center gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 xl:gap-24">
          {/* ==========================================
            LEFT CONTENT
        ========================================== */}

          <div className="min-w-0">
            {/* Verification Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D6E2F2] bg-[#EEF4FC] px-3.5 py-2">
              <ShieldCheck
                size={15}
                strokeWidth={1.8}
                aria-hidden="true"
                className="text-[#24558F]"
              />

              <span className="font-sans text-[10px] leading-none font-bold tracking-[0.16em] text-[#173D70] uppercase sm:text-[11px]">
                Verification Center
              </span>
            </div>

            {/* Heading */}

            <h2
              id="verification-heading"
              className="mt-5 font-heading text-[clamp(1.95rem,3.7vw,3.4rem)] leading-[1.1] font-bold tracking-[-0.055em] text-[#080F1B]"
            >
              Third-party tested.
              <span className="block ">Every batch on record.</span>
            </h2>

            {/* Description */}

            <p className="mt-5 max-w-[490px] font-sans text-[15px] leading-[1.8] font-medium text-muted sm:text-[17px]">
              Match the lot number on your vial to its certificate. Review
              purity, identity, net content and available contaminant screening
              results.
            </p>

            {/* ==========================================
              LOT SEARCH
          ========================================== */}

            <form onSubmit={handleVerify} className="mt-7 max-w-[490px]">
              <div className="group/search relative flex h-[56px] min-w-0 items-center gap-2 rounded-full border border-[#D6E0EE] bg-white p-1.5 shadow-[0_3px_12px_rgba(15,23,42,0.045),0_0_0_4px_rgba(196,215,242,0.20)] transition-all duration-300 focus-within:border-[#3268A8] focus-within:shadow-[0_3px_16px_rgba(15,23,42,0.07),0_0_0_4px_rgba(148,184,232,0.22)] sm:h-[62px]">
                <ScanLine
                  size={21}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  className="ml-3 shrink-0 text-[#647D9F] transition-colors duration-300 group-focus-within/search:text-[#173D70] sm:ml-4"
                />

                <label htmlFor="verification-lot" className="sr-only">
                  Enter your lot number
                </label>

                <input
                  id="verification-lot"
                  type="text"
                  value={lotNumber}
                  onChange={(event) => {
                    setLotNumber(event.target.value);
                    setError("");
                    setMatchedLot("");
                  }}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Enter your lot number"
                  className="h-full min-w-0 flex-1 border-none bg-transparent px-1 font-sans text-[14px] font-medium text-[#101D30] outline-none placeholder:text-[#748399] sm:px-2 sm:text-[15px]"
                />

                <button
                  type="submit"
                  className="btn-primary h-[42px]! min-w-[82px]! shrink-0 px-5! text-[14px]! sm:h-[48px]! sm:min-w-[110px]! sm:px-7! sm:text-[15px]!"
                >
                  Verify
                </button>
              </div>

              {/* Error */}

              {error && (
                <p
                  role="alert"
                  className="mt-3 px-3 font-sans text-[13px] font-medium text-red-600"
                >
                  {error}
                </p>
              )}

              {/* Success */}

              {matchedLot && !error && (
                <p
                  role="status"
                  className="mt-3 flex items-center gap-2 px-3 font-sans text-[13px] font-semibold text-[#24558F]"
                >
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  Certificate found for lot {matchedLot}
                </p>
              )}
            </form>

            {/* ==========================================
              QUALITY STATISTICS
          ========================================== */}

            <div className="mt-8 grid max-w-[510px] grid-cols-3 gap-3 border-t border-border pt-6 sm:gap-6">
              {/* Testing */}

              <div>
                <strong className="block font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-[#080F1B]">
                  7X
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-muted sm:text-[13px]">
                  Testing parameters
                </p>
              </div>

              {/* Purity */}

              <div>
                <strong className="block bg-linear-to-r from-[#173D70] via-[#3268A8] to-[#173D70] bg-clip-text font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-transparent tabular-nums">
                  {purity !== null ? `${purity.toFixed(2)}%` : "—"}
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-muted sm:text-[13px]">
                  {isExample ? "Example purity" : "Reported purity"}
                </p>
              </div>

              {/* Reports */}

              <div>
                <strong className="block font-heading text-[clamp(1.65rem,2.8vw,2.35rem)] leading-none font-bold tracking-[-0.055em] text-[#080F1B] tabular-nums">
                  {reportedTests}/7
                </strong>

                <p className="mt-2 font-sans text-[11px] leading-[1.5] font-medium text-muted sm:text-[13px]">
                  Results reported
                </p>
              </div>
            </div>

            {/* Laboratory Information */}

            <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <p className="font-sans text-[13px] leading-relaxed font-medium text-muted">
                {isExample ? "Example laboratory" : "Laboratory"}{" "}
                <strong className="font-bold text-[#101D30]">
                  {laboratory}
                </strong>
              </p>

              <Link
                href="/coa"
                className="group inline-flex items-center gap-1 font-sans text-[13px] font-bold text-primary transition-colors duration-300 hover:text-[#080F1B]"
              >
                COA Library
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* ==========================================
            CERTIFICATE PREVIEW
        ========================================== */}

          <div
            id="certificate-preview"
            className="relative mx-auto w-full max-w-[460px] scroll-mt-[calc(var(--header-offset,88px)+20px)] lg:mr-0"
          >
            {/* Certificate Card */}

            <article className="relative isolate overflow-hidden rounded-[24px] border border-[#DCE3ED] bg-white shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition-shadow duration-500 hover:shadow-[0_18px_50px_rgba(15,23,42,0.12)] sm:rounded-[28px]">
              {/* Certificate Header */}

              <header className="relative isolate flex min-h-[52px] items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-5 py-3.5 sm:px-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(148,184,232,0.16)_0%,transparent_65%)]"
                />

                <span className="font-sans text-[10px] leading-relaxed font-extrabold tracking-[0.14em] text-[#F1F5F9] uppercase sm:text-[11px]">
                  Certificate of Analysis
                </span>

                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B8D5FF]/20 bg-white/10 px-2.5 py-1.5 font-sans text-[10px] leading-none font-bold whitespace-nowrap text-[#DBEAFE] backdrop-blur-sm sm:text-[11px]">
                  <BadgeCheck size={14} strokeWidth={1.8} aria-hidden="true" />

                  {isExample
                    ? "Sample COA"
                    : matchedLot
                      ? "Matched lot"
                      : activeIndex === 0
                        ? "Latest lot"
                        : "Selected lot"}
                </span>
              </header>

              {/* Certificate Body */}

              <div
                key={activeCertificate.lot}
                className="certificate-content relative p-5 sm:p-6"
              >
                {/* Product */}

                <div>
                  <h3 className="font-heading text-[22px] leading-[1.3] font-bold tracking-[-0.045em] text-[#080F1B] sm:text-[25px]">
                    {productName}
                  </h3>

                  <p className="mt-1.5 font-sans text-[14px] font-medium text-muted">
                    Lot{" "}
                    <span className="font-mono text-[13px] font-semibold tracking-wide text-[#173D70]">
                      {activeCertificate.lot}
                    </span>
                  </p>
                </div>

                {/* Purity */}

                <div className="mt-6">
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <span className="font-sans text-[14px] font-medium text-muted">
                      Purity (HPLC-UV)
                    </span>

                    <strong className="font-heading text-[19px] font-bold tracking-[-0.035em] text-primary tabular-nums">
                      {purity !== null ? `${purity.toFixed(2)}%` : "See report"}
                    </strong>
                  </div>

                  {purity !== null && (
                    <div
                      role="progressbar"
                      aria-label="Reported purity"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={purity}
                      className="relative h-[7px] w-full overflow-hidden rounded-full bg-[#E8EEF6]"
                    >
                      <div
                        className="purity-progress relative h-full overflow-hidden rounded-full bg-linear-to-r from-[#080F1B] via-[#173D70] to-[#5083C2]"
                        style={{
                          width: `${purity}%`,
                        }}
                      >
                        <span className="certificate-shine absolute inset-y-0 w-16 bg-linear-to-r from-transparent via-white/40 to-transparent" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Certificate Details */}

                <dl className="mt-4 divide-y divide-[#E8EDF4]">
                  {[
                    {
                      label: "Laboratory",
                      value: laboratory,
                    },
                    {
                      label: "Net content",
                      value: measured,
                    },
                    {
                      label: "Completed",
                      value: completed,
                    },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <dt className="shrink-0 font-sans text-[14px] font-medium text-muted">
                        {label}
                      </dt>

                      <dd className="text-right font-sans text-[14px] font-bold text-[#101D30]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Certificate Actions */}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  {activeCertificate.pdfUrl ? (
                    <a
                      href={activeCertificate.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-4 font-sans text-[13px] font-semibold whitespace-nowrap text-white shadow-[0_3px_10px_rgba(8,15,27,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(8,15,27,0.20)] sm:h-12 sm:px-6 sm:text-[14px]"
                    >
                      {isExample ? "Sample PDF" : "View Certificate"}

                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <Link
                      href="/coa"
                      className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-4 font-sans text-[13px] font-semibold whitespace-nowrap text-white shadow-[0_3px_10px_rgba(8,15,27,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(8,15,27,0.20)] sm:h-12 sm:px-6 sm:text-[14px]"
                    >
                      All Certificates
                      <ArrowRight
                        size={17}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </Link>
                  )}

                  {/* Batch Navigation */}

                  {certificates.length > 1 && (
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changeCertificate(-1)}
                        aria-label="Previous certificate"
                        className="group flex size-10 items-center justify-center rounded-full border border-[#DCE3ED] bg-[#F5F8FC] text-[#101D30] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <ArrowLeft
                          size={17}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-x-0.5"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => changeCertificate(1)}
                        aria-label="Next certificate"
                        className="group flex size-10 items-center justify-center rounded-full border border-[#DCE3ED] bg-[#F5F8FC] text-[#101D30] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <ArrowRight
                          size={17}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  )}
                </div>

                {isExample && (
                  <p className="mt-4 font-sans text-[11px] leading-relaxed text-muted">
                    Example report from RIVN Research. Not a Pep Dept. batch
                    certificate.
                  </p>
                )}
              </div>
            </article>
          </div>
        </div>

        {/* ==========================================
          SEVEN TESTING PARAMETERS
      ========================================== */}

        <div className="mt-9 border-t border-border pt-7 sm:mt-11 sm:pt-9">
          {/* Results Header */}

          <div className="mb-7 flex items-center justify-between gap-3 sm:mb-8">
            <div>
              <h3 className="font-heading text-[21px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B] sm:text-[26px]">
                {isExample ? "Sample" : "Batch"}{" "}
                <span className="">test results.</span>
              </h3>

              <p className="mt-2 font-sans text-[13px] font-medium text-muted sm:text-[14px]">
                {productName} · Lot {activeCertificate.lot}
              </p>
            </div>

            <Link
              href="/coa"
              className="group inline-flex shrink-0 items-center gap-1.5 font-sans text-[13px] font-bold whitespace-nowrap text-primary transition-colors duration-300 hover:text-[#080F1B] sm:text-[14px]"
            >
              <span className="hidden sm:inline">Explore all certificates</span>

              <span className="sm:hidden">View All</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* ==========================================
            RESULTS GRID
        ========================================== */}

          <div
            key={`results-${activeCertificate.lot}`}
            className="certificate-content grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-9"
          >
            {reports.map(({ title, method, value, status, available }) => (
              <div key={title} className="group min-w-0">
                {/* Test Name */}

                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-[15px] font-bold tracking-[-0.035em] text-[#101D30] transition-colors duration-300 group-hover:text-primary sm:text-[17px]">
                    {title}
                  </h4>

                  {available && (
                    <FileCheck2
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="shrink-0 text-[#3268A8] transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </div>

                {/* Testing Method */}

                <p className="mt-1 min-h-[38px] font-sans text-[12px] leading-[1.5] font-medium text-muted sm:text-[13px]">
                  {method}
                </p>

                {/* Test Result */}

                <div className="mt-2 flex min-h-[26px] flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <strong
                    className={`font-heading text-[15px] leading-tight font-bold tracking-[-0.035em] tabular-nums sm:text-[17px] ${
                      available ? "text-[#173D70]" : "text-[#64748B]"
                    }`}
                  >
                    {value}
                  </strong>

                  {status && (
                    <span className="font-sans text-[11px] font-medium text-muted">
                      {status}
                    </span>
                  )}
                </div>

                {/* Navy Accent Bar */}

                <div
                  aria-hidden="true"
                  className="relative mt-3 h-[5px] w-full overflow-hidden rounded-full bg-[#E2E8F0]"
                >
                  {available && (
                    <div className="result-progress relative h-full w-full overflow-hidden rounded-full bg-linear-to-r from-[#080F1B] via-[#173D70] to-[#5083C2]">
                      <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[350%] motion-reduce:hidden" />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* ==========================================
              ORIGINAL CERTIFICATE LINK
          ========================================== */}

            <div className="group/report relative isolate flex min-w-0 flex-col justify-center overflow-hidden rounded-[17px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] p-4 shadow-[0_4px_14px_rgba(8,15,27,0.08)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(8,15,27,0.15)] motion-reduce:transform-none sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(148,184,232,0.18)_0%,transparent_70%)]"
              />

              <FileCheck2
                size={24}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mb-3 text-[#B8D5FF] transition-transform duration-500 group-hover/report:-translate-y-0.5"
              />

              {activeCertificate.pdfUrl ? (
                <a
                  href={activeCertificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 font-heading text-[14px] font-bold tracking-[-0.035em] text-white transition-colors duration-300 hover:text-[#B8D5FF] sm:text-[16px]"
                >
                  {isExample ? "Sample Report" : "Original Report"}

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover/report:translate-x-0.5 group-hover/report:-translate-y-0.5"
                  />
                </a>
              ) : (
                <Link
                  href="/coa"
                  className="inline-flex items-center justify-between gap-2 font-heading text-[14px] font-bold tracking-[-0.035em] text-white transition-colors duration-300 hover:text-[#B8D5FF] sm:text-[16px]"
                >
                  COA Library
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover/report:translate-x-0.5 group-hover/report:-translate-y-0.5"
                  />
                </Link>
              )}
            </div>
          </div>

          {/* ==========================================
            REPORT DISCLAIMER
        ========================================== */}

          <div className="mt-7 flex items-start gap-2.5 border-t border-border pt-5 sm:mt-8">
            <ShieldCheck
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#3268A8]"
            />

            <p className="font-sans text-[12px] leading-relaxed font-medium text-muted sm:text-[13px]">
              See the original certificate for assay methods, specifications,
              and reporting limits.
            </p>
          </div>
        </div>
      </div>

      {/* ==========================================
        ANIMATIONS
    ========================================== */}

      <style jsx>{`
        .certificate-content {
          animation: certificateFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .certificate-shine {
          animation: certificateShine 4s ease-in-out infinite;
        }

        .purity-progress {
          transform-origin: left;
          animation: progressFill 1.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .result-progress {
          transform-origin: left;
          animation: progressFill 1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes certificateFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progressFill {
          from {
            transform: scaleX(0);
          }

          to {
            transform: scaleX(1);
          }
        }

        @keyframes certificateShine {
          0% {
            left: -80px;
          }

          55%,
          100% {
            left: 110%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .certificate-content,
          .purity-progress,
          .result-progress {
            animation: none;
          }

          .certificate-shine {
            display: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
