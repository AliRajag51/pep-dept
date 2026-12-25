"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState("");

  const timerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* ==========================================
   AUTOMATIC POPUP
========================================== */

  useEffect(() => {
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsOpen(true);
    }, 5000);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  /* ==========================================
   OPEN & CLOSE
========================================== */

  const closePopup = () => {
    setIsOpen(false);
  };

  const openPopup = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setNotice("");
    setIsOpen(true);
  };

  /* ==========================================
     DIALOG & SCROLL LOCK
  ========================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  /* ==========================================
     NEWSLETTER SUBSCRIPTION
  ========================================== */

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !agreed) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "Pep Dept. - Newsletter Subscription";

    const body = `Email: ${email.trim()}\n\nI agree to receive product updates, research news and offers from Pep Dept.`;

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <>
      {/* Newsletter Dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="newsletter-heading"
        aria-describedby="newsletter-description"
        onCancel={(event) => {
          event.preventDefault();
          closePopup();
        }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closePopup();
        }}
        className="newsletter-popup fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-[820px] overflow-y-auto rounded-[26px] border border-white/80 bg-[#FCFDFF] p-0 text-[#080F1B] shadow-[0_30px_100px_rgba(8,15,27,0.22)] outline-none backdrop:bg-[#080F1B]/40 backdrop:backdrop-blur-[6px] sm:rounded-[32px]"
      >
        <div className="relative grid grid-cols-1 md:grid-cols-[43%_57%]">
          {/* Close Button */}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closePopup}
            aria-label="Close newsletter"
            className="group absolute top-3 right-3 z-30 flex size-9 items-center justify-center rounded-full border border-[#E1E6F0] bg-white/85 text-[#101D30] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#C5D2E8] hover:bg-[#EDF0FA] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#3268A8] sm:top-4 sm:right-4 sm:size-10"
          >
            <X
              size={19}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none"
            />
          </button>

          {/* ==========================================
            PRODUCT SHOWCASE
        ========================================== */}

          <div className="relative isolate flex h-[185px] items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#F5F8FF_0%,#EAEFFC_45%,#DFDDF5_100%)] sm:h-[220px] md:h-auto md:min-h-[440px]">
            {/* Product Composition */}

            <div className="relative h-full w-full select-none md:absolute md:inset-0">
              <Image
                src="/assets-d/single-vial.png"
                alt="Pep Dept. research peptide collection"
                fill
                sizes="(max-width: 767px) 100vw, 360px"
                draggable={false}
                className="pointer-events-none object-contain object-center"
              />
            </div>

            {/* Mobile Bottom Blend */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#FCFDFF] to-transparent md:hidden"
            />

            {/* Desktop Edge Blend */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-linear-to-l from-[#FCFDFF]/40 to-transparent md:block"
            />
          </div>

          {/* ==========================================
            NEWSLETTER CONTENT
        ========================================== */}

          <div className="flex min-w-0 flex-col justify-center px-5 pt-3 pb-6 text-center sm:px-9 sm:pb-8 md:px-9 md:py-10 md:text-left lg:px-10 lg:py-12">
            {/* Brand Logo */}

            <div className="mb-5 flex justify-center md:mb-7 md:justify-start">
              <Image
                src="/assets-d/pep-dept.png"
                alt="Pep Dept."
                width={140}
                height={48}
                className="h-auto w-[105px] object-contain sm:w-[120px]"
              />
            </div>

            {/* Heading */}

            <h2
              id="newsletter-heading"
              className="font-heading text-[34px] leading-[1.08] font-extrabold tracking-[-0.055em] text-[#080F1B] sm:text-[42px] lg:text-[46px]"
            >
              Stay in
              <br />
              <span>the Loop.</span>
            </h2>

            {/* Description */}

            <p
              id="newsletter-description"
              className="mx-auto mt-3 max-w-[340px] font-sans text-[15px] leading-[1.6] tracking-[-0.01em] text-[#526176] sm:text-[16px] md:mx-0"
            >
              Be the first to hear about new arrivals, restocks and exclusive
              Pep Dept. offers.
            </p>

            {/* Subscription Form */}

            <form onSubmit={handleSubscribe} className="mt-5">
              {/* Email Input */}

              <div className="group relative">
                <Mail
                  size={20}
                  strokeWidth={1.7}
                  className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#6482AB] transition-colors duration-300 group-focus-within:text-[#173D70]"
                />

                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>

                <input
                  id="newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setNotice("");
                  }}
                  placeholder="Your email address"
                  className="h-[52px] w-full rounded-full border border-[#DDE4F0] bg-[#F3F5FC] pr-5 pl-13 font-sans text-base font-medium text-[#080F1B] outline-none transition-all duration-300 placeholder:font-normal placeholder:text-[#64748B] hover:border-[#BDCCE3] focus:border-[#3268A8] focus:bg-white"
                />
              </div>

              {/* Consent */}

              <div className="mt-4 flex items-start gap-2.5 px-1 text-left">
                <input
                  id="newsletter-consent"
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#080F1B]"
                />

                <label
                  htmlFor="newsletter-consent"
                  className="cursor-pointer font-sans text-[13px] leading-[1.55] text-[#526176]"
                >
                  I agree to receive email updates and offers. Unsubscribe
                  anytime. See our{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={closePopup}
                    className="font-semibold text-[#24558F] underline decoration-[#A8BFDF] underline-offset-2 transition-colors hover:text-[#080F1B]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Subscribe Button */}

              <button
                type="submit"
                disabled={!agreed || !email.trim()}
                className="btn-primary mt-5 w-full"
              >
                Join the Newsletter
                <ArrowUpRight size={20} strokeWidth={2} />
              </button>

              {/* Subscription Notice */}

              {notice && (
                <p
                  role="status"
                  className="mt-3 text-center font-sans text-[13px] leading-relaxed font-medium text-[#24558F]"
                >
                  {notice}
                </p>
              )}
            </form>
          </div>
        </div>
      </dialog>

      {/* Popup Animation */}

      <style jsx>{`
        .newsletter-popup[open] {
          animation: newsletterEntrance 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .newsletter-popup[open]::backdrop {
          animation: newsletterBackdrop 0.35s ease-out both;
        }

        @keyframes newsletterEntrance {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.95);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes newsletterBackdrop {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-popup[open],
          .newsletter-popup[open]::backdrop {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
