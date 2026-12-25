"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Clock3,
  Send,
  FileCheck2,
  PackageSearch,
  CheckCircle2,
  Navigation,
} from "lucide-react";

import CustomSelect from "@/components/CustomSelect";
import PageHero from "@/components/PageHero";

/* ==========================================
   CONTACT INFORMATION
========================================== */

const contactEmail = "help@rivnresearch.com";

const contactPhone = "(615) 866-6338";

const phoneNumber = "+16158666338";

const contactLocation = "710 Nashville Pike Ste 104, Gallatin, TN 37066";

const contactHours = "Mon–Fri, 9:00 AM–5:00 PM CST";

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactLocation)}`;

/* ==========================================
   CONTACT SUBJECTS
========================================== */

const subjects = [
  "Product Information",
  "Order Assistance",
  "Certificate & Lab Reports",
  "Partnership Inquiry",
  "General Questions",
];

/* ==========================================
   FORM STYLES
========================================== */

const inputClass =
  "h-[52px] w-full rounded-2xl border border-[#DFE7F4] bg-[#F5F8FE] px-4 font-sans text-base font-medium text-[#101D30] transition-all duration-300 outline-none placeholder:text-[#617089] hover:border-[#B6CBE8] focus:border-[#3268A8] focus:bg-white sm:text-[15px]";

const labelClass =
  "mb-2.5 block font-sans text-[14px] font-bold text-[#101D30]";

/* ==========================================
   CONTACT METHOD CARD
========================================== */

interface ContactMethodProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  href?: string;
  external?: boolean;
}

function ContactMethod({
  icon: Icon,
  title,
  children,
  href,
  external = false,
}: ContactMethodProps) {
  const content = (
    <>
      {/* Icon */}

      <span className="flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-[#D4E1F5] bg-linear-to-br from-[#FAFBFF] to-[#DCE9FA] text-[#24558F] shadow-[0_3px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:border-[#B6CBE8] group-hover:from-[#EFEDFC] group-hover:to-[#DCE9FA] sm:size-12">
        <Icon size={22} strokeWidth={1.7} />
      </span>

      {/* Content */}

      <div className="min-w-0 flex-1">
        <h3 className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#24558F] uppercase">
          {title}
        </h3>

        <div className="mt-1 font-sans text-[14px] leading-[1.6] font-semibold wrap-break-word text-[#101D30] sm:text-[15px]">
          {children}
        </div>
      </div>

      {/* Arrow */}

      {href && (
        <ArrowUpRight
          size={19}
          strokeWidth={1.7}
          className="shrink-0 text-[#3268A8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  const className =
    "group flex min-w-0 items-center gap-3.5 rounded-[20px] border border-[#DFE7F4] bg-[#FAFBFF]/80 p-4 shadow-[0_3px_10px_rgba(15,23,42,0.025)] backdrop-blur-md transition-all duration-300 hover:border-[#B6CBE8] hover:bg-white hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)] sm:gap-4 sm:p-5";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

/* ==========================================
   CONTACT PAGE
========================================== */

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
  });

  const [notice, setNotice] = useState("");

  /* ==========================================
     UPDATE FORM
  ========================================== */

  const update = (event: {
    target: {
      name: string;
      value: string;
    };
  }) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
  };

  /* ==========================================
     SUBMIT CONTACT FORM
  ========================================== */

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) return;

    const subject = `[Pep Dept.] ${form.subject}`;

    const body = `Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}`;

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Your email draft is ready. Send it to complete your inquiry.");
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-[#F5F8FE] via-[#FAFBFF] to-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="We're Here to"
        highlight="Help."
        description="Get in touch for product inquiries, orders, and support."
        variant="contact"
      />

      {/* ==========================================
          MAIN CONTACT SECTION
      ========================================== */}

      <section className="px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* ==========================================
              LEFT — CONTACT INFORMATION
          ========================================== */}

          <aside
            data-aos="fade-up"
            className="relative isolate order-2 flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#DFE7F4] bg-linear-to-br from-[#F5F8FE] via-[#EEF4FC] to-[#EFEDFC] p-5 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[32px] sm:p-8 lg:order-1 lg:p-9"
          >
            {/* Contact Heading */}

            <header>
              <h2 className="font-heading text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] font-bold tracking-[-0.05em] text-[#080F1B]">
                Let&apos;s Start a{" "}
                <span className="bg-linear-to-r from-[#24558F] via-[#3268A8] to-[#24558F] bg-clip-text text-transparent">
                  Conversation.
                </span>
              </h2>

              <p className="mt-3 max-w-sm font-sans text-[14px] leading-[1.8] font-medium text-[#526176] sm:text-[15px]">
                Whether you have a question about our compounds or need help
                with an order, we&apos;re here to assist.
              </p>
            </header>

            {/* ==========================================
                CONTACT DETAILS
            ========================================== */}

            <div className="mt-7 space-y-3">
              {/* Address */}

              <ContactMethod
                icon={MapPin}
                title="Our Address"
                href={mapUrl}
                external
              >
                710 Nashville Pike Ste 104
                <br />
                Gallatin, TN 37066
              </ContactMethod>

              {/* Phone */}

              <ContactMethod icon={Phone} title="Text or Call">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="transition-colors duration-300 hover:text-[#24558F]"
                  >
                    {contactPhone}
                  </a>

                  <a
                    href={`sms:${phoneNumber}`}
                    aria-label="Send a text message"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E1F5] bg-[#EEF4FC] px-3 py-1.5 font-sans text-[11px] font-bold text-[#173D70] transition-all duration-300 hover:border-[#3268A8] hover:bg-[#DCE9FA]"
                  >
                    <MessageCircle size={13} strokeWidth={1.8} />
                    Text Us
                  </a>
                </div>
              </ContactMethod>

              {/* Email */}

              <ContactMethod
                icon={Mail}
                title="Email Our Team"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </ContactMethod>

              {/* Business Hours */}

              <ContactMethod icon={Clock3} title="Business Hours">
                {contactHours}
              </ContactMethod>
            </div>

            {/* ==========================================
                QUICK SUPPORT LINKS
            ========================================== */}

            <div className="mt-auto pt-7">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#B6CBE8] pt-5">
                {/* Track Order */}

                <Link
                  href="/track-order"
                  className="group/link inline-flex items-center gap-2 font-sans text-[13px] font-bold text-[#173D70] transition-colors duration-300 hover:text-[#080F1B]"
                >
                  <PackageSearch size={17} strokeWidth={1.7} />
                  Track Order
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>

                {/* COA */}

                <Link
                  href="/coa"
                  className="group/link inline-flex items-center gap-2 font-sans text-[13px] font-bold text-[#173D70] transition-colors duration-300 hover:text-[#080F1B]"
                >
                  <FileCheck2 size={17} strokeWidth={1.7} />
                  Lab Reports
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </aside>

          {/* ==========================================
              RIGHT — CONTACT FORM
          ========================================== */}

          <section
            data-aos="fade-up"
            data-aos-delay="100"
            aria-labelledby="contact-form-heading"
            className="relative isolate order-1 min-w-0 rounded-[26px] border border-[#DFE7F4] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.045)] sm:rounded-[32px] sm:p-8 lg:order-2 lg:p-10"
          >
            {/* Form Header */}

            <header className="mb-7">
              <h2
                id="contact-form-heading"
                className="font-heading text-[27px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B] sm:text-[34px]"
              >
                Send Us a{" "}
                <span className="bg-linear-to-r from-[#24558F] via-[#3268A8] to-[#24558F] bg-clip-text text-transparent">
                  Message.
                </span>
              </h2>

              <p className="mt-2 font-sans text-[14px] leading-relaxed font-medium text-[#526176] sm:text-[15px]">
                Share your inquiry and let us know how we can assist.
              </p>
            </header>

            {/* Contact Form */}

            <form onSubmit={submit} className="space-y-5">
              {/* ==========================================
                  NAME AND EMAIL
              ========================================== */}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}

                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Full Name <span className="text-[#3268A8]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                {/* Email Address */}

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address <span className="text-[#3268A8]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* ==========================================
                  SUBJECT
              ========================================== */}

              <div>
                <label htmlFor="contact-subject" className={labelClass}>
                  What Can We Help With?
                </label>

                <CustomSelect
                  id="contact-subject"
                  value={form.subject}
                  onChange={(event) =>
                    update({
                      target: {
                        name: "subject",
                        value: event.target.value,
                      },
                    })
                  }
                  placeholder="Choose your subject"
                  className="w-full"
                  triggerClassName="h-[52px]! rounded-2xl! px-4! font-medium! text-[#101D30]!"
                  options={subjects.map((subject) => ({
                    value: subject,
                    label: subject,
                  }))}
                />
              </div>

              {/* ==========================================
                  MESSAGE
              ========================================== */}

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Your Message <span className="text-[#3268A8]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us more about your inquiry..."
                  className="min-h-[160px] w-full resize-y rounded-2xl border border-[#DFE7F4] bg-[#F5F8FE] px-4 py-4 font-sans text-base leading-relaxed font-medium text-[#101D30] transition-all duration-300 outline-none placeholder:text-[#617089] hover:border-[#B6CBE8] focus:border-[#3268A8] focus:bg-white sm:text-[15px]"
                />
              </div>

              {/* ==========================================
                  SUBMIT BUTTON
              ========================================== */}

              <div>
                <button
                  type="submit"
                  className="btn-primary group h-[52px] w-full gap-2.5 text-[15px]"
                >
                  Prepare Message
                  <Send
                    size={18}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                {/* Success Message */}

                {notice && (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#D4E1F5] bg-[#EEF4FC] p-4 font-sans text-[13px] leading-relaxed font-medium text-[#173D70]"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0"
                    />

                    {notice}
                  </div>
                )}

                <p className="mt-3 text-center font-sans text-xs leading-relaxed font-medium text-[#526176]">
                  Opens your email application to complete your inquiry.
                </p>
              </div>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}
