"use client";

import Link from "next/link";
import Marquee from "react-fast-marquee";

import { ArrowUpRight, FileCheck2, FlaskConical } from "lucide-react";

import { products } from "@/data/products";

/* ==========================================
   LABORATORY REPORTS
========================================== */

const reports = products
  .filter((product) => product.active !== false)
  .map((product) => {
    const variant =
      product.variants?.[product.defaultVariant ?? 0] || product.variants?.[0];

    return {
      id: product.slug,
      name: product.name,
      strength: variant?.label || variant?.strength || "",
    };
  });

const firstRow = reports.filter((_, index) => index % 2 === 0);

const secondRow = reports.filter((_, index) => index % 2 !== 0);

/* ==========================================
   SEVEN TESTING PARAMETERS
========================================== */

const reportDetails = [
  "Identity",
  "Purity",
  "Net Content",
  "Endotoxin",
  "Microbial",
  "Heavy Metals",
  "Fentanyl",
];

/* ==========================================
   ILLUSTRATIVE CHROMATOGRAMS
========================================== */

const charts = [
  "M0 69 Q10 63 20 69 T40 68 T60 69 Q75 69 85 58 Q95 48 105 67 L135 68 Q151 68 160 28 Q168 -3 176 28 Q185 68 200 68 L260 68",

  "M0 70 Q12 65 24 70 T48 69 L75 69 Q88 69 96 42 Q104 24 113 53 Q120 69 135 69 L155 69 Q169 69 177 22 Q185 0 193 25 Q202 69 218 69 L260 69",

  "M0 69 Q10 65 20 69 T40 69 L65 69 Q78 69 85 59 Q95 47 105 65 L130 69 Q152 69 163 18 Q171 -2 180 23 Q190 69 210 69 L260 69",

  "M0 70 Q10 65 20 70 T45 69 L70 69 Q81 69 90 60 Q101 49 110 65 L142 69 Q155 69 164 32 Q173 4 182 32 Q190 69 205 69 L260 69",
];

/* ==========================================
   REPORT CARD
========================================== */

function ReportCard({
  report,
  index,
}: {
  report: (typeof reports)[number];
  index: number;
}) {
  const chart = charts[index % charts.length];

  return (
    <article className="group relative mx-2 flex min-h-[360px] w-[270px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] p-4 shadow-[0_5px_18px_rgba(15,23,42,0.055)] transition-all duration-500 hover:-translate-y-1 hover:border-[#B8C8DE] hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)] motion-reduce:transform-none sm:mx-2.5 sm:w-[300px] sm:rounded-[25px] sm:p-5">
      {/* ==========================================
        PRODUCT HEADER
    ========================================== */}

      <div className="flex min-h-[52px] items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-heading text-[17px] leading-tight font-extrabold tracking-[-0.04em] text-[#080F1B] transition-colors duration-300 group-hover:text-primary sm:text-[19px]">
            {report.name}
          </h3>

          {report.strength && (
            <p className="mt-1.5 font-sans text-[12px] leading-none font-bold tracking-[0.04em] text-[#24558F] uppercase">
              {report.strength}
            </p>
          )}
        </div>

        {/* Certificate Icon */}

        <Link
          href="/coa"
          aria-label={`Explore the COA library for ${report.name}`}
          className="flex size-10 shrink-0 items-center justify-center rounded-[13px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-[#E1EDFF] shadow-[0_3px_8px_rgba(8,15,27,0.12)] transition-all duration-300 hover:scale-105 hover:border-[#42648F] hover:text-white hover:shadow-[0_5px_14px_rgba(8,15,27,0.18)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <FileCheck2
            size={20}
            strokeWidth={1.7}
            aria-hidden="true"
            className="transition-transform duration-500 group-hover:-rotate-6"
          />
        </Link>
      </div>

      {/* ==========================================
        CHROMATOGRAM
    ========================================== */}

      <div className="relative mt-3 overflow-hidden rounded-[15px] border border-[#DCE6F3] bg-linear-to-b from-[#F8FAFD] to-[#E9F1FC] px-2.5 py-2 transition-colors duration-500 group-hover:border-[#B8CDE8]">
        {/* Chart Label */}

        <span className="absolute top-2.5 left-3 z-10 font-sans text-[9px] font-semibold tracking-[0.08em] text-[#24558F] uppercase">
          Illustrative HPLC
        </span>

        <svg
          viewBox="0 0 260 85"
          aria-hidden="true"
          preserveAspectRatio="none"
          className="h-[74px] w-full sm:h-[80px]"
        >
          {/* Horizontal Grid Lines */}

          {[15, 35, 55, 75].map((y) => (
            <line
              key={y}
              x1="0"
              x2="260"
              y1={y}
              y2={y}
              stroke="#7399C9"
              strokeOpacity="0.22"
              strokeDasharray="3 5"
            />
          ))}

          {/* Vertical Grid Lines */}

          {[25, 65, 105, 145, 185, 225].map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1="0"
              y2="85"
              stroke="#7399C9"
              strokeOpacity="0.14"
              strokeDasharray="3 5"
            />
          ))}

          {/* Chart Fill */}

          <path d={`${chart} L260 85 L0 85 Z`} fill="#94B8E8" opacity="0.28" />

          {/* Chart Line */}

          <path
            d={chart}
            fill="none"
            stroke="#24558F"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Moving Light Reflection */}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-linear-to-r from-transparent via-white/65 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[350%] motion-reduce:hidden"
        />
      </div>

      {/* ==========================================
        REPORT INFORMATION
    ========================================== */}

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
          <span className="font-sans text-[13px] font-medium text-muted">
            Report Type
          </span>

          <span className="font-sans text-[13px] font-bold text-[#101D30]">
            COA
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 pt-3">
          <span className="font-sans text-[13px] font-medium text-muted">
            Documentation
          </span>

          <span className="rounded-md border border-[#D6E2F2] bg-[#E5EEF9] px-2.5 py-1.5 font-sans text-[11px] leading-none font-bold whitespace-nowrap text-[#173D70]">
            Batch-specific
          </span>
        </div>
      </div>

      {/* ==========================================
        TESTING PARAMETERS
    ========================================== */}

      <div className="mt-4 border-t border-[#E2E8F0] pt-3.5">
        {/* Testing Heading */}

        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <FlaskConical
              size={15}
              strokeWidth={1.7}
              aria-hidden="true"
              className="text-[#24558F]"
            />

            <span className="font-sans text-[12px] font-bold text-[#101D30]">
              Testing Parameters
            </span>
          </div>

          <span className="bg-linear-to-r from-[#173D70] via-[#3268A8] to-[#173D70] bg-clip-text font-heading text-[15px] font-extrabold tracking-[-0.035em] text-transparent">
            7X
          </span>
        </div>

        {/* Testing Labels */}

        <div className="flex flex-wrap items-center gap-1.5">
          {reportDetails.map((detail) => (
            <span
              key={detail}
              className="inline-flex items-center justify-center rounded-full border border-[#DCE3ED] bg-white/85 px-2.5 py-1.5 font-sans text-[11px] leading-none font-semibold whitespace-nowrap text-[#475A73] transition-colors duration-300 group-hover:border-[#C5D6EC] group-hover:bg-[#EEF4FC] group-hover:text-[#173D70]"
            >
              {detail}
            </span>
          ))}
        </div>
      </div>

      {/* ==========================================
        CARD FOOTER
    ========================================== */}

      <div className="mt-auto pt-4">
        <Link
          href="/coa"
          className="group/coa flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3.5 font-sans text-[13px] font-bold text-[#24558F] transition-colors duration-300 hover:text-[#080F1B]"
        >
          View COA Library
          <ArrowUpRight
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/coa:translate-x-0.5 group-hover/coa:-translate-y-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

/* ==========================================
   LABORATORY TRANSPARENCY
========================================== */

export default function LaboratoryTransparency() {
  return (
    <section
      aria-labelledby="laboratory-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-transparent via-[#EEF3FA] to-transparent py-6"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ==========================================
          SECTION HEADING
      ========================================== */}

        <header className="mx-auto mb-6 max-w-4xl text-center sm:mb-8">
          <h2
            id="laboratory-heading"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-[#080F1B]!"
          >
            Science Behind <span className="!">Every Vial.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed font-medium tracking-[-0.015em] text-muted md:text-xl"
          >
            Seven testing parameters. Transparent documentation.
          </p>
        </header>

        {/* ==========================================
          DUAL MARQUEE
      ========================================== */}

        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
        >
          {/* First Row — Moving Left */}

          {firstRow.length > 0 && (
            <div className="py-2.5 motion-reduce:hidden">
              <Marquee
                speed={32}
                direction="left"
                pauseOnHover
                pauseOnClick
                gradient={false}
                autoFill
              >
                {firstRow.map((report, index) => (
                  <ReportCard key={report.id} report={report} index={index} />
                ))}
              </Marquee>
            </div>
          )}

          {/* Second Row — Moving Right */}

          {secondRow.length > 0 && (
            <div className="py-2.5 motion-reduce:hidden">
              <Marquee
                speed={28}
                direction="right"
                pauseOnHover
                pauseOnClick
                gradient={false}
                autoFill
              >
                {secondRow.map((report, index) => (
                  <ReportCard
                    key={report.id}
                    report={report}
                    index={index + 1}
                  />
                ))}
              </Marquee>
            </div>
          )}

          {/* Reduced Motion */}

          <div className="hidden snap-x snap-mandatory overflow-x-auto px-5 py-4 motion-reduce:flex">
            {reports.map((report, index) => (
              <div key={report.id} className="shrink-0 snap-center">
                <ReportCard report={report} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* ==========================================
          CTA
      ========================================== */}

        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-7 flex flex-col items-center text-center sm:mt-9"
        >
          <Link
            href="/coa"
            className="btn-primary h-[52px] min-w-[225px] px-7 text-[15px]"
          >
            Explore Testing Reports
          </Link>
        </div>
      </div>
    </section>
  );
}
