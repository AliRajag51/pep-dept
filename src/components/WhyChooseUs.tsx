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
    {/* Gold Offset Layer */}

    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 -z-10 rounded-[20px] bg-linear-to-br from-[#EAD1A7] via-[#D9B77F] to-[#B38A50] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transform-none sm:rounded-[24px]"
    />

    {/* Main Card */}

    <article className="relative isolate flex h-full w-full min-w-0 flex-col items-center overflow-hidden rounded-[20px] border border-[#E5C58E]/15 bg-[linear-gradient(125deg,#302b25_0%,#211e1a_45%,#181715_100%)] px-3 py-5 text-center shadow-[0_4px_14px_rgba(35,29,20,0.08)] transition-all duration-500 ease-out group-hover:scale-[1.015] group-hover:border-[#D4AF74]/40 group-hover:shadow-[0_12px_28px_rgba(35,29,20,0.16)] motion-reduce:transform-none sm:rounded-[24px] sm:px-6 sm:py-6 lg:px-7 lg:py-7">
      {/* Ambient Gold Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 size-[260px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(218,178,112,0.13)_0%,transparent_70%)] transition-transform duration-700 ease-out group-hover:scale-125"
      />

      {/* Subtle Dot Texture */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(232,205,157,0.12)_0.7px,transparent_0.7px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      {/* Animated Lordicon */}

      <div className="flex size-13 shrink-0 items-center justify-center rounded-[16px] border border-[#E5C58E]/20 bg-linear-to-br from-[#E5C58E]/15 to-[#E5C58E]/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-[#E5C58E]/40 group-hover:shadow-[0_5px_20px_rgba(218,178,112,0.12)] motion-reduce:transform-none sm:size-[60px] sm:rounded-[19px]">
        <lord-icon
          src={feature.icon}
          trigger="loop"
          delay={`${2500 + index * 300}`}
          colors="primary:#fff0d2,secondary:#d4ab6a"
          className="size-9 sm:size-10"
          aria-hidden="true"
        />
      </div>

      {/* Content */}

      <div className="mt-3.5 flex flex-1 flex-col items-center sm:mt-4">
        <h3 className="font-heading text-[16px] leading-tight font-extrabold tracking-[-0.035em] text-[#FFF9EF] transition-colors duration-300 group-hover:text-[#EAC993] sm:text-[20px] lg:text-[21px]">
          {feature.title}
        </h3>

        <p className="mt-2 max-w-[320px] font-sans text-[14px] leading-[1.6] font-normal tracking-[-0.01em] text-[#C8BCA9] transition-colors duration-300 group-hover:text-[#E0D4C1] sm:text-[15px] lg:text-[16px]">
          {feature.description}
        </p>
      </div>

      {/* Smooth Hover Shine */}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-12 bg-linear-to-r from-transparent via-[#F7DEB2]/5 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-[400%] motion-reduce:hidden"
      />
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
      className="relative overflow-hidden bg-linear-to-b from-[#fffdfb] via-[#F8F1E4] to-[#FFFDF9] px-4 py-12 sm:px-6 md:py-14 lg:px-8"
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
            Why Choose{" "}
            <span className="bg-linear-to-r from-[#896531] via-[#ae8952] to-[#896531] bg-clip-text text-transparent">
              Pep Dept.
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-3 max-w-[540px] font-sans text-md leading-relaxed tracking-[-0.015em] text-[#746b5e] md:text-xl"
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
