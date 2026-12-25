"use client";

export default function ButtonHoverEffect() {
  return (
    <style jsx global>{`
      @layer components {
        /* ==========================================
           PEP DEPT. — EXPANDING CIRCLE BUTTON
        ========================================== */

        .btn-primary {
          position: relative;
          isolation: isolate;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;

          height: 52px;
          padding: 0 28px;
          gap: 14px;

          border: none;
          border-radius: 9999px;

          background: linear-gradient(
            125deg,
            #101d30 0%,
            #080f1b 45%,
            #030609 100%
          );

          color: #f8fafc;

          font-family: var(--font-figtree), sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1;
          white-space: nowrap;
          text-decoration: none;

          cursor: pointer;

          box-shadow:
            0 5px 14px rgba(8, 15, 27, 0.14),
            inset 0 0 0 1px rgba(148, 184, 232, 0.12);

          transition:
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.4s ease,
            color 0.4s ease;

          -webkit-tap-highlight-color: transparent;
        }

        /* Button With Icon */

        .btn-primary:has(> svg:last-child) {
          padding-left: 28px;
          padding-right: 62px;
        }

        /* Expanding Navy Circle */

        .btn-primary::before {
          content: "";
          position: absolute;
          z-index: -1;

          top: 50%;
          right: 6px;

          width: 40px;
          height: 40px;

          border-radius: 9999px;
          pointer-events: none;

          background: linear-gradient(
            135deg,
            #223b5c 0%,
            #172b46 50%,
            #101d30 100%
          );

          box-shadow: inset 0 0 0 1px rgba(184, 213, 255, 0.18);

          transform: translateY(-50%) scale(0);

          transition:
            width 0.65s cubic-bezier(0.76, 0, 0.24, 1),
            height 0.65s cubic-bezier(0.76, 0, 0.24, 1),
            right 0.65s cubic-bezier(0.76, 0, 0.24, 1),
            transform 0.65s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .btn-primary:has(> svg:last-child)::before {
          transform: translateY(-50%) scale(1);
        }

        /* Icon Position */

        .btn-primary > svg:last-child {
          position: absolute;
          right: 16px;
          top: 50%;

          width: 20px;
          height: 20px;

          color: #dbeafe;

          transform: translateY(-50%);

          transition:
            transform 0.6s cubic-bezier(0.65, 0, 0.35, 1),
            color 0.4s ease;
        }

        /* ==========================================
           HOVER INTERACTION
        ========================================== */

        @media (hover: hover) and (pointer: fine) {
          .btn-primary:not(:disabled):not([aria-disabled="true"]):hover {
            transform: translateY(-2px);
            color: #ffffff;

            box-shadow:
              0 8px 22px rgba(8, 15, 27, 0.2),
              0 2px 5px rgba(8, 15, 27, 0.08),
              inset 0 0 0 1px rgba(184, 213, 255, 0.22);
          }

          .btn-primary:not(:disabled):not(
              [aria-disabled="true"]
            ):hover::before {
            width: 100%;
            height: 100%;
            right: 0;
            transform: translateY(-50%) scale(1);
          }

          .btn-primary:not(:disabled):not([aria-disabled="true"]):hover
            > svg:last-child {
            color: #ffffff;
            transform: translateY(-50%) rotate(360deg);
          }
        }

        /* Click */

        .btn-primary:not(:disabled):not([aria-disabled="true"]):active {
          transform: scale(0.96);
          box-shadow: none;
          transition-duration: 0.15s;
        }

        /* Keyboard Accessibility */

        .btn-primary:focus-visible {
          outline: 2px solid #3268a8;
          outline-offset: 4px;
        }

        /* Disabled */

        .btn-primary:disabled,
        .btn-primary[aria-disabled="true"] {
          opacity: 0.5;
          cursor: not-allowed;
          box-shadow: none;
        }

        /* ==========================================
           DESKTOP
        ========================================== */

        @media (min-width: 640px) {
          .btn-primary {
            height: 56px;
            font-size: 16px;
          }

          .btn-primary:has(> svg:last-child) {
            padding-left: 32px;
            padding-right: 70px;
          }

          .btn-primary::before {
            width: 44px;
            height: 44px;
          }

          .btn-primary > svg:last-child {
            right: 18px;
          }
        }

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .btn-primary,
          .btn-primary::before,
          .btn-primary > svg:last-child {
            transition: none !important;
          }

          .btn-primary:hover,
          .btn-primary:active {
            transform: none !important;
          }

          .btn-primary:hover > svg:last-child {
            transform: translateY(-50%) !important;
          }
        }
      }
    `}</style>
  );
}
