"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  options?: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  compact?: boolean;
  triggerClassName?: string;
  dropdownClassName?: string;
  openUp?: boolean;
}

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  className = "",
  disabled = false,
  compact = false,
  triggerClassName = "",
  dropdownClassName = "",
  openUp = false,
}: CustomSelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((option) => option.value === value);

  /* ==========================================
     OUTSIDE CLICK & ESCAPE
  ========================================== */

  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  /* ==========================================
     SELECT OPTION
  ========================================== */

  const handleSelect = (option: SelectOption) => {
    onChange?.({ target: { value: option.value } });
    setOpen(false);
    triggerRef.current?.focus();
  };

return (
  <div
    ref={wrapperRef}
    className={`relative min-w-0 ${open ? "z-50" : ""} ${className}`}
  >
    {/* ==========================================
        SELECT TRIGGER
    ========================================== */}

    <button
      ref={triggerRef}
      id={selectId}
      type="button"
      disabled={disabled}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={`${selectId}-options`}
      onClick={() => setOpen((previous) => !previous)}
      className={`group/select flex w-full items-center justify-between rounded-full border text-left font-sans font-semibold text-[#101D30] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${
        compact
          ? "gap-2 px-3.5 py-2 text-[12px]"
          : "h-12 gap-3 px-5 text-[14px] sm:h-[52px] sm:text-[15px]"
      } ${
        open
          ? "border-[#94B8E8] bg-[#F8FAFF] shadow-[0_3px_10px_rgba(36,85,143,0.06)]"
          : "border-[#DCE5F3] bg-[#F1F5FC] shadow-[inset_0_1px_2px_rgba(15,23,42,0.025)] hover:border-[#B8C8DE] hover:bg-[#EEF3FC]"
      } ${triggerClassName}`}
    >
      {/* Selected Value */}

      <span className="min-w-0 truncate tracking-[-0.015em]">
        {selected?.label || placeholder}
      </span>

      {/* Dropdown Icon */}

      <ChevronDown
        size={compact ? 15 : 18}
        strokeWidth={1.8}
        aria-hidden="true"
        className={`shrink-0 transition-all duration-300 ease-out motion-reduce:transition-none ${
          open
            ? "rotate-180 text-[#24558F]"
            : "text-[#647D9F] group-hover/select:text-[#173D70]"
        }`}
      />
    </button>

    {/* ==========================================
        DROPDOWN MENU
    ========================================== */}

    {open && (
      <div
        id={`${selectId}-options`}
        role="listbox"
        aria-label={placeholder}
        className={`absolute right-0 z-50 max-h-[280px] overflow-y-auto overscroll-contain rounded-[20px] border border-[#E1E7F3] bg-[#FAFBFF]/95 p-1.5 shadow-[0_6px_15px_rgba(15,23,42,0.04),0_18px_45px_rgba(36,55,95,0.10),inset_0_1px_1px_rgba(255,255,255,0.9)] backdrop-blur-xl [scrollbar-color:#C5D6EC_transparent] [scrollbar-width:thin] ${
          openUp
            ? "select-dropdown-up bottom-full mb-2 origin-bottom"
            : "select-dropdown-down top-full mt-2 origin-top"
        } ${compact ? "w-48" : "left-0"} ${dropdownClassName}`}
      >
        <div className="flex flex-col gap-1">
          {options.map((option) => {
            const active = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(option)}
                className={`group/option flex w-full items-center justify-between gap-3 rounded-[14px] border text-left font-sans transition-all duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${
                  compact
                    ? "px-3 py-2.5 text-[12px]"
                    : "px-3.5 py-3 text-[14px]"
                } ${
                  active
                    ? "border-[#D1E0F5] bg-linear-to-br from-[#EEF4FF] to-[#E3EAF9] font-bold text-[#173D70] shadow-[0_2px_5px_rgba(36,85,143,0.045)]"
                    : "border-transparent bg-transparent font-medium text-[#526176] hover:border-[#E1E9F6] hover:bg-[#F0F4FC] hover:text-[#080F1B]"
                }`}
              >
                {/* Option Label */}

                <span className="min-w-0 break-words tracking-[-0.01em]">
                  {option.label}
                </span>

                {/* Selected Indicator */}

                {active && (
                  <span
                    aria-hidden="true"
                    className={`flex shrink-0 items-center justify-center rounded-full bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_2px_5px_rgba(8,15,27,0.12)] ${
                      compact ? "size-4" : "size-5"
                    }`}
                  >
                    <Check size={compact ? 10 : 12} strokeWidth={2.5} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    )}

    {/* ==========================================
        DROPDOWN ANIMATION
    ========================================== */}

    <style jsx>{`
      .select-dropdown-down {
        animation: selectDropdownDown 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
      }

      .select-dropdown-up {
        animation: selectDropdownUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
      }

      @keyframes selectDropdownDown {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes selectDropdownUp {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.98);
        }

        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .select-dropdown-down,
        .select-dropdown-up {
          animation: none;
        }
      }
    `}</style>
  </div>
);
}
