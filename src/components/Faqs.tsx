"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What are your peptides intended for?",
    answer:
      "Our peptides are intended exclusively for laboratory research, analytical studies, and scientific exploration. They are not intended for human or animal consumption.",
  },
  {
    question: "How do I store my research compounds?",
    answer:
      "Keep your compounds protected from heat, light, and moisture. Refer to the individual product documentation for specific storage and handling requirements.",
  },
  {
    question: "When will my order arrive?",
    answer:
      "Delivery times vary depending on your location and selected shipping service. Tracking information is provided when available.",
  },
  {
    question: "Can I request a return or refund?",
    answer: (
      <>
        Due to the specialized nature of research compounds, returns are
        restricted once an order has been dispatched. If you experience an order
        or quality issue, please{" "}
        <Link
          href="/contact"
          className="font-semibold text-[#24558F] underline decoration-[#94B8E8] underline-offset-2 transition-colors duration-300 hover:text-[#080F1B] hover:decoration-[#080F1B]"
        >
          contact our team
        </Link>{" "}
        with your order and batch details for assistance.
      </>
    ),
  },
  {
    question: "What are the restrictions on product use?",
    answer:
      "Pep Dept. compounds are supplied strictly for laboratory research. Customers are responsible for appropriate handling, storage, and use in accordance with applicable regulations.",
  },
];

/* ==========================================
   FAQ ITEM
========================================== */

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <article
      className={`group relative overflow-hidden rounded-[18px] border transition-all duration-500 sm:rounded-[22px] ${
        isOpen
          ? "border-[#B8CDE8] bg-linear-to-br from-white via-[#F5F8FC] to-[#E9F1FC] shadow-[0_6px_22px_rgba(15,23,42,0.065)]"
          : "border-[#E2E8F0] bg-white hover:border-[#B8C8DE] hover:bg-[#F8FAFC] hover:shadow-[0_4px_14px_rgba(15,23,42,0.04)]"
      }`}
    >
      {/* Question */}

      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-6 sm:py-5"
        >
          <span
            className={`min-w-0 flex-1 font-heading text-[16px] leading-[1.4] font-bold tracking-[-0.03em] transition-colors duration-300 sm:text-[19px] ${
              isOpen
                ? "text-[#173D70]"
                : "text-[#080F1B] group-hover:text-[#24558F]"
            }`}
          >
            {faq.question}
          </span>

          {/* Animated Toggle */}

          <span
            aria-hidden="true"
            className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:size-10 ${
              isOpen
                ? "border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_3px_10px_rgba(8,15,27,0.15)]"
                : "border-[#E2E8F0] bg-[#F1F4F8] text-[#173D70] group-hover:border-[#B8CDE8] group-hover:bg-[#E5EEF9]"
            }`}
          >
            <Plus
              size={20}
              strokeWidth={1.8}
              className={`transition-transform duration-500 ease-out motion-reduce:transition-none ${
                isOpen ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        </button>
      </h3>

      {/* Animated Answer */}

      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5 sm:px-6 sm:pb-6">
            <p className="max-w-[740px] font-sans text-[15px] leading-[1.7] tracking-[-0.01em] text-muted sm:text-base">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   FAQ SECTION
========================================== */

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="relative isolate w-full overflow-hidden bg-linear-to-b from-transparent via-[#EEF3FA] to-transparent px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[900px]">
        {/* Section Heading */}

        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
        >
          <h2
            id="faq-heading"
            className="section-heading tracking-[-0.055em] text-[#080F1B]!"
          >
            Common <span className="!">Questions.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-base leading-relaxed tracking-[-0.015em] text-muted md:text-xl">
            Find answers about our products, shipping and policies.
          </p>
        </header>

        {/* FAQ Accordion */}

        <div className="flex flex-col gap-3 sm:gap-3.5">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              data-aos="fade-up"
              data-aos-delay={index * 60}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
