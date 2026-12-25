"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowUpRight,
  FileCheck2,
  Pause,
  Play,
  ScanLine,
  Wifi,
  Signal,
} from "lucide-react";

const steps = [
  [
    "Open the certificate",
    "Scan the QR code on your vial or find the product in our COA library.",
  ],
  [
    "Match the label",
    "Check that the product name, strength and lot number match your vial.",
  ],
  [
    "Review the report",
    "Read the test date, methods and results listed on the certificate of analysis.",
  ],
];

const sample = [
  ["Product", "BPC-157"],
  ["Strength", "10 mg"],
  ["Lot number", "DEMO-01"],
];

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative size-full">
      {["top-[17%] h-[5%]", "top-[27%] h-[9%]", "top-[39%] h-[9%]"].map(
        (position) => (
          <span
            key={position}
            className={`absolute -left-[0.55cqw] w-[0.8cqw] rounded-l-sm bg-linear-to-b from-[#999b9c] via-[#343739] to-[#717576] ${position}`}
          />
        )
      )}
      <span className="absolute top-[31%] -right-[0.55cqw] h-[13%] w-[0.8cqw] rounded-r-sm bg-linear-to-b from-[#929698] via-[#303234] to-[#696d70]" />

      <div className="relative size-full rounded-[6.3cqw] border border-[#73787a] bg-[linear-gradient(135deg,#d2d3d1,#515659_17%,#25282b_44%,#94989b_74%,#33373a)] p-[0.5cqw] shadow-[0_3cqw_6cqw_#34240f29,0_0.8cqw_1.4cqw_#22180c26,inset_0_1px_1px_#ffffff85]">
        <div className="size-full rounded-[5.8cqw] bg-[#08090a] p-[0.95cqw]">
          <div className="flex size-full flex-col overflow-hidden rounded-[4.85cqw] bg-white font-sans text-[#111315]">
            <div className="relative flex h-[10%] shrink-0 items-center justify-between px-[2.6cqw]">
              <span className="pl-[0.6cqw] text-[2.1cqw] font-bold">9:41</span>
              <div className="absolute left-1/2 flex h-[53%] w-[31%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[0.9cqw]">
                <span className="size-[1.45cqw] rounded-full border border-[#242931] bg-[radial-gradient(circle_at_35%_30%,#385681,#0c1423_55%)]" />
              </div>
              <div className="flex items-center gap-[0.4cqw]">
                <Signal className="size-[2.2cqw]" strokeWidth={3} />
                <Wifi className="size-[2.1cqw]" strokeWidth={3} />
                <span className="relative h-[1.55cqw] w-[2.9cqw] rounded-[0.4cqw] border border-black/60 p-px">
                  <span className="block h-full w-[86%] rounded-[0.15cqw] bg-black" />
                  <span className="absolute top-1/2 -right-[0.48cqw] h-[55%] w-[0.3cqw] -translate-y-1/2 rounded-r bg-black/60" />
                </span>
              </div>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
              {children}
            </div>
            <div className="grid h-[5%] shrink-0 place-items-center">
              <span className="h-[0.65cqw] w-[36%] rounded-full bg-black" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type VerificationProps = {
  vialSrc?: string;
  /** Center of the QR code in the source image, measured in percent. */
  qrX?: number;
  qrY?: number;
  zoom?: number;
};

export default function ProductVerificationNew({
  vialSrc = "/assets-d/verification-vial.png",
  qrX = 50,
  qrY = 60,
  zoom = 1.8,
}: VerificationProps = {}) {
  const stage = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false);
  const pauseRequested = useRef(false);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          paused: true,
          repeat: -1,
          defaults: { ease: "power2.inOut" },
        });
        animation.current = tl;

        // The vial occupies 36% of the stage and starts 24% left of center.
        tl.fromTo(
          q(".vial"),
          { xPercent: 2400 / 36 },
          { xPercent: 0, duration: 0.9 },
          1.65
        )
          .fromTo(
            q(".phone"),
            { xPercent: 65, rotation: 7, opacity: 0 },
            { xPercent: 0, rotation: 0, opacity: 1, duration: 0.9 },
            1.65
          )
          .fromTo(
            q(".camera"),
            { filter: "blur(7px)", scale: 1.16 },
            { filter: "blur(0px)", scale: 1, duration: 0.85 },
            2.55
          )
          .fromTo(
            q(".target"),
            { opacity: 0, scale: 1.25 },
            { opacity: 1, scale: 1, duration: 0.38 },
            3.4
          )
          .fromTo(
            q(".beam"),
            { top: "4%" },
            {
              top: "94%",
              duration: 0.84,
              repeat: 1,
              yoyo: true,
              ease: "sine.inOut",
            },
            3.78
          )
          .to(q(".target"), { opacity: 0, duration: 0.18 }, 5.46)
          .fromTo(
            q(".found"),
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.25 },
            5.48
          )
          .fromTo(
            q(".report"),
            { opacity: 0, yPercent: 8 },
            { opacity: 1, yPercent: 0, duration: 0.45 },
            6.35
          )
          .to(q(".sheet"), { yPercent: -31, duration: 1.8 }, 7.85)
          .to(
            q(".phone"),
            { xPercent: 65, rotation: 7, opacity: 0, duration: 0.85 },
            9.72
          )
          .to(q(".vial"), { xPercent: 2400 / 36, duration: 0.9 }, 9.72)
          .to(
            q(".glass"),
            {
              yPercent: -2,
              repeat: 3,
              yoyo: true,
              duration: 2.75,
              ease: "sine.inOut",
            },
            0
          );

        const observer = new IntersectionObserver(([entry]) => {
          const visible = entry.isIntersecting;
          tl.paused(!visible || pauseRequested.current);
        });
        observer.observe(root);
        return () => {
          observer.disconnect();
          animation.current = null;
        };
      },
      root
    );
    return () => media.revert();
  }, []);

  return (
    <section
      aria-labelledby="verification-heading"
      className="relative isolate overflow-hidden bg-transparent px-4 text-text sm:px-6 md:py-10 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-y-6 max-lg:max-w-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_auto_auto] lg:gap-x-10 xl:gap-x-16">
        {/* Section Header */}

        <header className="text-center lg:text-left">
          <h2
            id="verification-heading"
            className="section-heading tracking-[-0.055em] text-[#080F1B]!"
          >
            How to verify <span className="!">your vial.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed tracking-[-0.015em] text-muted md:text-xl lg:mx-0">
            Find the certificate of analysis (COA) for your batch and compare it
            with the details on your label.
          </p>
        </header>

        {/* ==========================================
          VERIFICATION ANIMATION
      ========================================== */}

        <div
          ref={stage}
          className="relative flex w-full min-w-0 items-center overflow-hidden rounded-[24px] border border-[#DCE3ED] bg-[radial-gradient(ellipse_at_50%_32%,#FFFFFF_0%,#EEF3FA_55%,#D6E2F2_100%)] pb-9 shadow-[0_10px_32px_rgba(15,23,42,0.06)] motion-reduce:pb-0 sm:rounded-[32px] sm:pb-0 lg:col-start-2 lg:row-start-1 lg:row-span-3"
        >
          <div
            aria-hidden="true"
            className="relative mx-auto aspect-[1.2] w-full max-w-[540px] select-none [container-type:inline-size]"
          >
            {/* Product Vial */}

            <div className="vial absolute bottom-[9%] left-[8%] h-[76%] w-[36%]">
              <div className="absolute inset-x-[14%] -bottom-[2%] h-[6%] rounded-[50%] bg-[#101D30]/20 blur-md" />

              <div className="glass relative size-full">
                <Image
                  src={vialSrc}
                  alt=""
                  fill
                  sizes="(max-width: 520px) 36vw, 173px"
                  draggable={false}
                  className="object-contain object-bottom drop-shadow-[0_12px_11px_rgba(15,23,42,0.15)]"
                />
              </div>
            </div>

            {/* Mobile Phone */}

            <div className="phone absolute right-[6%] bottom-[6%] h-[86%] w-[39%]">
              <PhoneFrame>
                {/* Camera Preview */}

                <div className="camera absolute inset-0 overflow-hidden bg-linear-to-br from-[#F8FAFC] to-[#D6E2F2]">
                  <div
                    className="absolute top-1/2 left-1/2"
                    style={{
                      width: `${zoom * 100}%`,
                      transform: `translate(-${qrX}%, -${qrY}%)`,
                    }}
                  >
                    <Image
                      src={vialSrc}
                      width={600}
                      height={1200}
                      sizes="360px"
                      alt=""
                      draggable={false}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>

                {/* QR Scanner */}

                <div className="target absolute top-1/2 left-1/2 aspect-square w-[73%] -translate-x-1/2 -translate-y-1/2 rounded-[2cqw] border-[1.5px] border-[#80B4FF] shadow-[0_0_0_80cqw_#080F1B55]">
                  <span className="beam absolute inset-x-0 h-0.5 bg-[#6DAAFF] shadow-[0_0_8px_#4285E8]" />
                </div>

                {/* Code Detected */}

                <div className="found absolute inset-x-[12%] bottom-[9%] flex items-center justify-center gap-1 rounded-full border border-white/15 bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] py-[1.2cqw] text-[2.5cqw] font-semibold text-white shadow-[0_3px_10px_rgba(8,15,27,0.15)]">
                  <ScanLine className="size-[3cqw] text-[#B8D5FF]" />
                  Code found
                </div>

                {/* Certificate Preview */}

                <div className="report absolute inset-0 bg-[#F5F8FC] pt-[1.4cqw]">
                  <div className="flex items-center justify-between border-b border-[#DCE3ED] px-[2.5cqw] pb-[2cqw] text-[2.5cqw] font-bold text-[#080F1B]">
                    Pep Dept.
                    <span className="text-[#24558F]">SAMPLE</span>
                  </div>

                  <div className="h-full overflow-hidden">
                    <div className="sheet mx-[1.8cqw] mt-[2cqw] rounded-[2cqw] border border-[#E2E8F0] bg-white px-[1.8cqw] py-[3cqw] text-[2.25cqw] text-[#526176] shadow-[0_3px_10px_rgba(15,23,42,0.04)]">
                      <FileCheck2 className="mb-[2cqw] size-[5cqw] text-[#24558F]" />

                      <p className="font-heading text-[3cqw] leading-tight font-bold text-[#080F1B]">
                        Certificate of Analysis
                      </p>

                      <dl className="mt-[2cqw] divide-y divide-[#E8EDF4]">
                        {sample.map(([title, value]) => (
                          <div
                            key={title}
                            className="flex justify-between py-[1.8cqw]"
                          >
                            <dt>{title}</dt>

                            <dd className="font-bold text-[#101D30]">
                              {value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-[2cqw] font-bold text-[#101D30]">
                        Report details
                      </p>

                      {["Analysis date", "Test method", "Results"].map(
                        (field) => (
                          <div
                            key={field}
                            className="flex items-center justify-between py-[1.5cqw]"
                          >
                            {field}

                            <span className="h-[1cqw] w-1/3 rounded-full bg-[#DCE6F3]" />
                          </div>
                        )
                      )}

                      <p className="mt-[2cqw] font-semibold text-[#24558F]">
                        Illustration only
                      </p>
                    </div>
                  </div>
                </div>
              </PhoneFrame>
            </div>
          </div>

          {/* Animation Controls */}

          <button
            type="button"
            aria-label={
              paused ? "Play verification demo" : "Pause verification demo"
            }
            onClick={() => {
              pauseRequested.current = !paused;
              animation.current?.paused(!paused);
              setPaused(!paused);
            }}
            className="absolute right-2 bottom-2 grid size-10 place-items-center rounded-full border border-[#DCE3ED] bg-white/90 text-[#101D30] shadow-[0_3px_10px_rgba(15,23,42,0.08)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hidden sm:right-4 sm:bottom-4"
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>

        {/* ==========================================
          VERIFICATION STEPS
      ========================================== */}

        <ol className="relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#F8FAFC] to-[#EEF3FA] px-4 py-5 shadow-[0_5px_20px_rgba(15,23,42,0.045)] sm:gap-3 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-none sm:p-0 sm:shadow-none lg:col-start-1 lg:row-start-2">
          {steps.map(([title, description], i) => (
            <li
              key={title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="group/step relative isolate flex min-w-0 items-start gap-4 pb-6 last:pb-0 sm:items-center sm:gap-6 sm:overflow-hidden sm:rounded-[24px] sm:border sm:border-[#E2E8F0] sm:bg-linear-to-r sm:from-[#F5F8FC] sm:via-[#FCFDFF] sm:to-white sm:px-6 sm:py-6 sm:shadow-[0_3px_12px_rgba(15,23,42,0.035)] sm:transition-all sm:duration-500 sm:ease-out sm:last:pb-6 sm:hover:border-[#B8C8DE] sm:hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
            >
              {/* ==========================================
                MOBILE TIMELINE
            ========================================== */}

              {i < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 flex w-px items-center justify-center bg-linear-to-b from-[#94AFD3] via-[#CFDDF0] to-[#94AFD3] sm:hidden"
                >
                  <span className="size-1.5 shrink-0 rotate-45 rounded-[1px] bg-[#3268A8] ring-4 ring-[#F8FAFC]" />
                </div>
              )}

              {/* Mobile Step Number */}

              <div
                aria-hidden="true"
                className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] shadow-[0_3px_8px_rgba(8,15,27,0.12)] ring-4 ring-[#E5EEF9] sm:hidden"
              >
                <span className="bg-linear-to-br from-white via-[#E1EDFF] to-[#A9C8F5] bg-clip-text font-heading text-[16px] leading-none font-extrabold tracking-[-0.035em] text-transparent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* ==========================================
                DESKTOP DESIGN
            ========================================== */}

              {/* Sliding Hover Background */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 hidden origin-left scale-x-0 bg-linear-to-r from-[#E5EEF9] via-[#F1F6FD] to-[#FCFDFF] transition-transform duration-700 ease-out group-hover/step:scale-x-100 motion-reduce:transition-none sm:block"
              />

              {/* Navy Accent */}

              <span
                aria-hidden="true"
                className="absolute top-1/2 left-0 hidden h-0 w-[3px] -translate-y-1/2 rounded-r-full bg-linear-to-b from-[#5083C2] to-[#101D30] transition-all duration-500 group-hover/step:h-[55%] sm:block"
              />

              {/* Desktop Step Number */}

              <div
                aria-hidden="true"
                className="relative hidden w-16 shrink-0 flex-col items-center justify-center sm:flex"
              >
                <span className="font-sans text-[10px] leading-none font-bold tracking-[0.18em] text-[#526A8A] uppercase">
                  Step
                </span>

                <span className="mt-1.5 bg-linear-to-b from-[#3268A8] via-[#173D70] to-[#080F1B] bg-clip-text font-heading text-[44px] leading-none font-extrabold tracking-[-0.065em] text-transparent tabular-nums transition-transform duration-500 ease-out motion-safe:group-hover/step:-translate-y-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Desktop Vertical Divider */}

              <div
                aria-hidden="true"
                className="relative hidden h-16 w-px shrink-0 items-center justify-center bg-linear-to-b from-transparent via-[#B8C8DE] to-transparent sm:flex"
              >
                <span className="absolute size-1.5 rotate-45 rounded-[1px] bg-[#799BC8] transition-all duration-500 group-hover/step:rotate-[135deg] group-hover/step:bg-[#173D70]" />
              </div>

              {/* ==========================================
                STEP CONTENT
            ========================================== */}

              <div className="min-w-0 flex-1 pt-0.5 transition-transform duration-500 ease-out sm:pt-0 sm:motion-safe:group-hover/step:translate-x-1">
                <h3 className="font-heading text-[17px] leading-tight font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover/step:text-primary sm:text-[20px]">
                  {title}
                </h3>

                <p className="mt-1.5 font-sans text-[14px] leading-[1.6] font-medium text-muted sm:text-[15px] sm:leading-[1.65]">
                  {description}
                </p>
              </div>

              {/* Desktop Decorative Corner Rings */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 -z-10 hidden size-28 rounded-full border border-[#94B8E8]/20 transition-transform duration-700 ease-out group-hover/step:scale-125 sm:block"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 -z-10 hidden size-20 rounded-full border border-[#94B8E8]/25 transition-transform duration-700 ease-out group-hover/step:scale-125 sm:block"
              />
            </li>
          ))}
        </ol>

        {/* ==========================================
          VERIFICATION ACTIONS
      ========================================== */}

        <div
          data-aos="fade-up"
          className="flex w-full items-center justify-center lg:col-start-1 lg:row-start-3 lg:justify-start"
        >
          <Link href="/coa" className="btn-primary">
            Explore COA Library
          </Link>
        </div>
      </div>
    </section>
  );
}
