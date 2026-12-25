"use client";

import Script from "next/script";

const features = [
  {
    number: "01",
    title: "≥99% Purity",
    description: "High-purity compounds with batch-specific COAs.",
    icon: "/icons/content.json",
  },
  {
    number: "02",
    title: "7X Quality Testing",
    description: "Seven quality checks for every batch.",
    icon: "/icons/network.json",
  },
  {
    number: "03",
    title: "USA Lab Tested",
    description: "Independently verified by US laboratories.",
    icon: "/icons/verified.json",
  },
  {
    number: "04",
    title: "Free 2-Day Shipping",
    description: "Complimentary shipping on orders over $200.",
    icon: "/icons/truck.json",
  },
  {
    number: "05",
    title: "Email Support",
    description: "Get a personal response within 24 hours.",
    icon: "/icons/support.json",
  },
  {
    number: "06",
    title: "Secure Checkout",
    description: "Encrypted payments and protected data.",
    icon: "/icons/world.json",
  },
];

/* ==========================================
   FEATURE CARD
========================================== */

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 80}
      className="group relative isolate flex h-full min-w-0 pr-1.5 pb-1.5"
    >
      {/* Soft Blue Offset Layer */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 -z-10 rounded-[20px] bg-linear-to-br from-[#EDF2F8] via-[#DCE6F3] to-[#BDCEE5] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none sm:rounded-[24px]"
      />

      {/* Main Card */}

      <article className="relative isolate flex h-full w-full min-w-0 flex-col items-center overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-linear-to-br from-white via-[#FCFDFF] to-[#F5F8FC] px-3 py-5 text-center shadow-[0_3px_10px_rgba(15,23,42,0.035)] transition-all duration-500 ease-out group-hover:scale-[1.015] group-hover:border-[#B8C8DE] group-hover:shadow-[0_10px_24px_rgba(15,23,42,0.09)] motion-reduce:transform-none sm:rounded-[24px] sm:px-6 sm:py-6 lg:px-7 lg:py-7">
        {/* Animated Lordicon */}

        <div className="flex size-13 shrink-0 items-center justify-center rounded-[16px] border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] shadow-[0_4px_12px_rgba(8,15,27,0.12)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-[#42648F] group-hover:shadow-[0_8px_20px_rgba(8,15,27,0.18)] motion-reduce:transform-none sm:size-[60px] sm:rounded-[19px]">
          <lord-icon
            src={feature.icon}
            trigger="loop"
            delay={`${2500 + index * 300}`}
            colors="primary:#F1F5F9,secondary:#94B8E8"
            className="size-9 sm:size-10"
            aria-hidden="true"
          />
        </div>

        {/* Content */}

        <div className="mt-3.5 flex flex-1 flex-col items-center sm:mt-4">
          <h3 className="font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover:text-[#24558F] sm:text-[20px] lg:text-[21px]">
            {feature.title}
          </h3>

          <p className="mt-2 max-w-[320px] font-sans text-[14px] leading-[1.6] font-normal tracking-[-0.01em] text-muted sm:text-[15px] lg:text-[16px]">
            {feature.description}
          </p>
        </div>
      </article>
    </div>
  );
}

/* ==========================================
   WHY CHOOSE PEP DEPT.
========================================== */

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-linear-to-b from-transparent via-[#EEF3FA] to-transparent px-4 sm:px-6 py-6 lg:px-8"
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}

        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="why-title"
            data-aos="fade-up"
            className="section-heading tracking-[-0.055em] text-text"
          >
            Why Choose <span className="">Pep Dept.</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[540px] font-sans text-base leading-relaxed tracking-[-0.015em] text-muted md:text-xl"
          >
            Quality you can verify. Service you can rely on.
          </p>
        </header>

        {/* Feature Cards */}

        <div className="grid grid-cols-2 items-stretch gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
