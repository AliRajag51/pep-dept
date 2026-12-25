"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  ChevronDown,
  ListTree,
  MessageCircle,
} from "lucide-react";

/* ==========================================
   TYPES
========================================== */

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  lastUpdated?: string;
}

/* ==========================================
   DEDICATED POLICY HERO
========================================== */

function PolicyHero({
  title,
  lastUpdated,
}: {
  title: string;
  lastUpdated?: string;
}) {
  const words = title.trim().split(/\s+/);

  const highlight = words.length > 1 ? words.pop() : "";

  return (
    <header className="relative isolate overflow-hidden border-b border-[#DFE7F4] bg-[#F5F8FE]">
      {/* Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30 bg-linear-to-b from-[#F0EFFC] via-[#F5F8FE] to-[#FAFBFF]"
      />

      {/* Hero Content */}

      <div className="relative mx-auto max-w-7xl px-4 pt-[calc(var(--header-offset,88px)+22px)] pb-7 text-center sm:px-6 sm:pt-[calc(var(--header-offset,88px)+26px)] sm:pb-8 lg:px-8 lg:pt-[calc(var(--header-offset,88px)+30px)] lg:pb-9">
        {/* Heading */}

        <h1
          data-aos="fade-up"
          className="mx-auto max-w-5xl font-heading text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.12] font-bold tracking-[-0.055em] text-[#080F1B]"
        >
          {words.join(" ")}

          {highlight && (
            <>
              {" "}
              <span>{highlight}</span>
            </>
          )}
        </h1>

        {/* Description */}

        <p
          data-aos="fade-up"
          data-aos-delay="80"
          className="mx-auto mt-3 max-w-2xl font-sans text-[15px] leading-relaxed font-medium text-[#526176] sm:text-[17px]"
        >
          Our commitment to clarity and transparency.
        </p>

        {/* Last Updated */}

        {lastUpdated && (
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-4 flex items-center justify-center gap-3"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-linear-to-r from-transparent to-[#B6CBE8] sm:w-12"
            />

            <div className="flex items-center gap-2 font-sans text-[12px] font-medium text-[#526176] sm:text-[13px]">
              <CalendarDays
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#24558F]"
              />

              <span>Last updated</span>

              <time className="font-semibold text-[#101D30]">
                {lastUpdated}
              </time>
            </div>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-linear-to-l from-transparent to-[#B6CBE8] sm:w-12"
            />
          </div>
        )}
      </div>
    </header>
  );
}

/* ==========================================
   POLICY NAVIGATION
========================================== */

function PolicyNavigation({
  sections,
  activeSection,
  onNavigate,
}: {
  sections: LegalSection[];
  activeSection: number;
  onNavigate: (index: number) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ==========================================
          DESKTOP NAVIGATION
      ========================================== */}

      <div className="hidden lg:block">
        {/* Contents Heading */}

        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="font-heading text-[22px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B]">
            On this page
          </h2>

          <span className="font-sans text-[13px] font-semibold text-[#24558F] tabular-nums">
            {String(activeSection + 1).padStart(2, "0")}
            <span className="mx-1.5 text-[#62738B]">/</span>
            <span className="text-[#526176]">
              {String(sections.length).padStart(2, "0")}
            </span>
          </span>
        </div>

        {/* Reading Progress */}

        <div
          aria-hidden="true"
          className="mb-5 h-[3px] w-full overflow-hidden rounded-full bg-[#DFE7F4]"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-[#3268A8] to-[#89A9D9] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              width: `${
                sections.length
                  ? ((activeSection + 1) / sections.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>

        {/* Contents Links */}

        <nav aria-label="Policy contents" className="relative space-y-1">
          {sections.map((section, index) => {
            const active = activeSection === index;

            return (
              <a
                key={index}
                href={`#policy-heading-${index}`}
                aria-current={active ? "location" : undefined}
                onClick={() => onNavigate(index)}
                className={`group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-[13px] border px-3.5 py-3 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#3268A8] ${
                  active
                    ? "border-[#CBD9ED] bg-linear-to-r from-[#EBEDFB] to-[#EEF4FC] shadow-[0_2px_6px_rgba(15,23,42,0.04)]"
                    : "border-transparent hover:bg-[#EEF4FC]"
                }`}
              >
                {/* Number */}

                <span
                  className={`shrink-0 font-heading text-[12px] font-bold tabular-nums transition-colors duration-300 ${
                    active
                      ? "text-[#173D70]"
                      : "text-[#62738B] group-hover:text-[#24558F]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Title */}

                <span
                  className={`min-w-0 flex-1 font-sans text-[14px] leading-[1.45] transition-all duration-300 ${
                    active
                      ? "font-bold text-[#101D30]"
                      : "font-medium text-[#394960] group-hover:translate-x-0.5 group-hover:text-[#101D30]"
                  }`}
                >
                  {section.title}
                </span>

                {/* Active Indicator */}

                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full bg-[#3268A8] transition-all duration-300 ${
                    active ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Sidebar Bottom Line */}

        <div className="mt-5 h-px bg-linear-to-r from-[#CBD9ED] via-[#DFE7F4] to-transparent" />
      </div>

      {/* ==========================================
          MOBILE NAVIGATION
      ========================================== */}

      <div className="overflow-hidden rounded-[18px] border border-[#CBD9ED] bg-[#FCFDFF] shadow-[0_3px_14px_rgba(15,23,42,0.04)] lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-policy-contents"
          onClick={() => setMobileOpen((previous) => !previous)}
          className="flex min-h-[58px] w-full items-center gap-3 bg-linear-to-r from-[#EEF4FC] to-[#EEF4FC] px-4 py-3 text-left"
        >
          <ListTree
            size={20}
            strokeWidth={1.7}
            aria-hidden="true"
            className="shrink-0 text-[#24558F]"
          />

          <span className="min-w-0 flex-1 truncate font-heading text-[16px] font-bold tracking-[-0.035em] text-[#101D30]">
            On this page
          </span>

          <span className="shrink-0 font-sans text-[12px] font-semibold text-[#24558F] tabular-nums">
            {String(activeSection + 1).padStart(2, "0")}
            <span className="mx-1 text-[#62738B]">/</span>
            {String(sections.length).padStart(2, "0")}
          </span>

          <ChevronDown
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className={`shrink-0 text-[#24558F] transition-transform duration-300 ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Sliding Mobile Contents */}

        <div
          id="mobile-policy-contents"
          className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div
            className={`min-h-0 overflow-hidden ${
              mobileOpen ? "visible" : "invisible"
            }`}
          >
            <nav
              aria-label="Mobile policy contents"
              className="space-y-1 border-t border-[#DFE7F4] p-2.5"
            >
              {sections.map((section, index) => {
                const active = activeSection === index;

                return (
                  <a
                    key={index}
                    href={`#policy-heading-${index}`}
                    aria-current={active ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();

                      setMobileOpen(false);
                      onNavigate(index);

                      const target = document.getElementById(
                        `policy-heading-${index}`
                      );

                      if (!target) return;

                      const reducedMotion = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;

                      window.setTimeout(
                        () => {
                          target.scrollIntoView({
                            behavior: reducedMotion ? "instant" : "smooth",
                            block: "start",
                          });

                          window.history.replaceState(
                            null,
                            "",
                            `#policy-heading-${index}`
                          );
                        },
                        reducedMotion ? 0 : 420
                      );
                    }}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 font-sans text-[14px] transition-colors duration-300 ${
                      active
                        ? "bg-[#EBEDFB] font-bold text-[#101D30]"
                        : "font-medium text-[#394960] hover:bg-[#EEF4FC]"
                    }`}
                  >
                    <span className="shrink-0 font-heading text-xs font-bold text-[#24558F] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {section.title}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

/* ==========================================
   LEGAL PAGE
========================================== */

export default function LegalPage({
  title,
  sections,
  lastUpdated,
}: LegalPageProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [canStick, setCanStick] = useState(true);

  const sidebarRef = useRef<HTMLElement>(null);

  /* ==========================================
     ACTIVE SECTION ON SCROLL
  ========================================== */

  useEffect(() => {
    const elements = sections.map((_, index) =>
      document.getElementById(`policy-heading-${index}`)
    );

    let animationFrame = 0;

    const updateActiveSection = () => {
      const headerOffset =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-offset"
          )
        ) || 96;

      const activationPoint = headerOffset + 85;

      let current = 0;

      elements.forEach((element, index) => {
        if (!element) return;

        if (element.getBoundingClientRect().top <= activationPoint) {
          current = index;
        }
      });

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (reachedBottom && sections.length > 0) {
        current = sections.length - 1;
      }

      setActiveSection((previous) =>
        previous === current ? previous : current
      );
    };

    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrame = 0;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      window.cancelAnimationFrame(animationFrame);
    };
  }, [sections]);

  /* ==========================================
     RESPONSIVE STICKY SIDEBAR
  ========================================== */

  useEffect(() => {
    const sidebar = sidebarRef.current;

    if (!sidebar) return;

    const checkSidebar = () => {
      const headerOffset =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-offset"
          )
        ) || 96;

      const availableHeight = window.innerHeight - headerOffset - 40;

      setCanStick(sidebar.offsetHeight <= availableHeight);
    };

    checkSidebar();

    const observer = new ResizeObserver(checkSidebar);

    observer.observe(sidebar);

    window.addEventListener("resize", checkSidebar);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkSidebar);
    };
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-b from-[#F5F8FE] via-[#FAFBFF] to-white">
      {/* Dedicated Policy Hero */}

      <PolicyHero title={title} lastUpdated={lastUpdated} />

      {/* ==========================================
          DOCUMENT LAYOUT
      ========================================== */}

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-16 lg:px-8 lg:pt-10 lg:pb-20">
        <div className="grid min-w-0 items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-12">
          {/* ==========================================
              CONTENTS SIDEBAR
          ========================================== */}

          <aside
            ref={sidebarRef}
            className={`min-w-0 ${
              canStick
                ? "lg:sticky lg:top-[calc(var(--header-offset,96px)+16px)]"
                : "lg:relative"
            }`}
          >
            {sections.length > 0 && (
              <PolicyNavigation
                sections={sections}
                activeSection={activeSection}
                onNavigate={setActiveSection}
              />
            )}
          </aside>

          {/* ==========================================
              DOCUMENT CONTENT
          ========================================== */}

          <article className="min-w-0 lg:border-l lg:border-[#DFE7F4] lg:pl-10 xl:pl-12">
            <div className="divide-y divide-[#DFE7F4]">
              {sections.map((section, index) => {
                const active = activeSection === index;

                return (
                  <section
                    key={index}
                    id={`policy-heading-${index}`}
                    aria-labelledby={`policy-title-${index}`}
                    className="group/section relative scroll-mt-[calc(var(--header-offset,96px)+22px)] py-6 first:pt-0 last:pb-0 sm:py-7"
                  >
                    {/* ==========================================
                        SECTION HEADING
                    ========================================== */}

                    <div className="flex items-center gap-3.5 sm:gap-4">
                      {/* Editorial Number */}

                      <div className="relative flex shrink-0 items-center gap-3">
                        <span
                          className={`font-heading text-[20px] leading-none font-bold tracking-[-0.055em] tabular-nums transition-colors duration-500 sm:text-[24px] ${
                            active ? "text-[#24558F]" : "text-[#62738B]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`h-[22px] w-px rotate-[18deg] transition-colors duration-500 sm:h-[26px] ${
                            active ? "bg-[#3268A8]" : "bg-[#CBD9ED]"
                          }`}
                        />
                      </div>

                      {/* Title */}

                      <h2
                        id={`policy-title-${index}`}
                        className="min-w-0 font-heading text-[21px] leading-[1.3] font-bold tracking-[-0.045em] wrap-break-word text-[#080F1B] sm:text-[25px] lg:text-[27px]"
                      >
                        {section.title}
                      </h2>
                    </div>

                    {/* ==========================================
                        BODY CONTENT
                    ========================================== */}

                    <div className="mt-4 space-y-3.5">
                      {section.paragraphs?.map((paragraph, i) => (
                        <p
                          key={i}
                          className="font-sans text-[15px] leading-[1.85] font-normal wrap-break-word text-[#394960] sm:text-[16px] sm:leading-[1.9]"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {/* Policy List */}

                      {Boolean(section.items?.length) && (
                        <ul className="mt-4 space-y-3">
                          {section.items?.map((item, i) => (
                            <li
                              key={i}
                              className="group/item flex items-start gap-3.5 sm:gap-4"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[9px] flex size-3 shrink-0 items-center justify-center rounded-full border border-[#B6CBE8] transition-all duration-300 group-hover/item:border-[#3268A8]"
                              >
                                <span className="size-1.5 rounded-full bg-[#3268A8] transition-transform duration-300 group-hover/item:scale-125" />
                              </span>

                              <span className="min-w-0 font-sans text-[15px] leading-[1.85] font-normal wrap-break-word text-[#394960] sm:text-[16px]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>

            {/* ==========================================
                SUPPORT SECTION
            ========================================== */}

            <section className="relative isolate mt-9 overflow-hidden rounded-[24px] border border-[#CBD9ED] bg-linear-to-br from-[#F5F8FE] via-[#EEF4FC] to-[#EBEDFB] px-5 py-6 sm:mt-11 sm:rounded-[28px] sm:px-7 sm:py-7">
              <div className="relative flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
                {/* Support Content */}

                <div className="flex min-w-0 items-center gap-4">
                  <span className="hidden size-14 shrink-0 items-center justify-center rounded-[18px] border border-white bg-white/80 text-[#24558F] shadow-[0_4px_14px_rgba(15,23,42,0.08)] backdrop-blur-md sm:flex">
                    <MessageCircle
                      size={26}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <h2 className="font-heading text-[24px] leading-tight font-bold tracking-[-0.05em] text-[#080F1B] sm:text-[27px]">
                      Still Have{" "}
                      <span className="bg-linear-to-r from-[#173D70] via-[#3268A8] to-[#24558F] bg-clip-text text-transparent">
                        Questions?
                      </span>
                    </h2>

                    <p className="mt-2 font-sans text-[14px] leading-relaxed font-medium text-[#394960] sm:text-[15px]">
                      Our team is here to help with your inquiries.
                    </p>
                  </div>
                </div>

                {/* Contact CTA */}

                <Link
                  href="/contact"
                  className="btn-primary h-[50px] min-w-[165px] shrink-0 px-7 text-[15px]"
                >
                  Contact Us
                </Link>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
