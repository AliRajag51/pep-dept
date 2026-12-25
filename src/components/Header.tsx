"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  Search,
  UserRound,
  FlaskConical,
  ChevronRight,
} from "lucide-react";

import { ShoppingCart } from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";
import TopBar from "./TopBar";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

function MobileSidebar({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    const sidebar = document.getElementById("mobile-navigation");

    const closeButton =
      sidebar?.querySelector<HTMLButtonElement>("[data-menu-close]");

    closeButton?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !sidebar) return;

      const focusable = sidebar.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex="0"]'
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const accountActive =
    pathname === "/account" || pathname.startsWith("/account/");

return (
  <div
    aria-hidden={!open}
    className={`fixed inset-0 z-[100] transition-[visibility] duration-500 lg:hidden ${
      open ? "visible pointer-events-auto" : "invisible pointer-events-none"
    }`}
  >
    {/* ==========================================
        BACKDROP
    ========================================== */}

    <div
      aria-hidden="true"
      onClick={onClose}
      className={`absolute inset-0 bg-[#080F1B]/35 backdrop-blur-[5px] transition-opacity duration-500 ease-out motion-reduce:transition-none ${
        open ? "opacity-100" : "opacity-0"
      }`}
    />

    {/* ==========================================
        SIDEBAR
    ========================================== */}

    <aside
      id="mobile-navigation"
      aria-label="Mobile navigation"
      aria-modal="true"
      role="dialog"
      inert={!open}
      className={`absolute inset-y-0 right-0 flex h-dvh w-[min(385px,91vw)] flex-col overflow-hidden rounded-l-[28px] border-l border-[#E2EAF5] bg-linear-to-b from-[#F1F6FD] via-[#F8FAFE] to-[#F3F7FC] shadow-[-15px_0_60px_rgba(15,23,42,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* ==========================================
          SIDEBAR HEADER
      ========================================== */}

      <header className="relative isolate shrink-0 overflow-hidden px-5 pt-[max(20px,env(safe-area-inset-top))] pb-5 sm:px-6">
        {/* Subtle Light Blue Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#CFE2FC_0%,transparent_75%)] opacity-50"
        />

        <div className="flex items-center justify-between gap-4">
          {/* Logo */}

          <Link
            href="/"
            onClick={onClose}
            aria-label="Pep Dept. home"
            className="inline-flex items-center"
          >
            <Image
              src="/assets-d/pep-dept.png"
              alt="Pep Dept."
              width={200}
              height={64}
              className="h-auto w-[125px] max-w-full object-contain"
            />
          </Link>

          {/* Close Button */}

          <button
            data-menu-close
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="group flex size-11 shrink-0 items-center justify-center rounded-full border border-[#DCE6F3] bg-white/80 text-[#101D30] shadow-[0_3px_10px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#B8CDE8] hover:bg-[#E5EEF9] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X
              size={21}
              strokeWidth={1.7}
              aria-hidden="true"
              className="transition-transform duration-500 ease-out group-hover:rotate-90 motion-reduce:transform-none"
            />
          </button>
        </div>
      </header>

      {/* Header Divider */}

      <div className="mx-5 h-px shrink-0 bg-linear-to-r from-[#E2EAF5] via-[#C5D6EC] to-[#E2EAF5] sm:mx-6" />

      {/* ==========================================
          NAVIGATION
      ========================================== */}

      <nav
        aria-label="Sidebar navigation"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {/* Navigation Label */}

        <div
          className={`mb-4 flex items-center gap-3 px-3 transition-all duration-500 motion-reduce:transition-none ${
            open
              ? "translate-y-0 opacity-100 delay-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <span aria-hidden="true" className="h-px w-5 bg-[#7399C9]" />

          <p className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#24558F] uppercase">
            Explore Pep Dept.
          </p>
        </div>

        {/* Navigation Links */}

        <div className="space-y-1.5">
          {navLinks.map((link, index) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));

            return (
              <div
                key={link.href}
                className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                }`}
                style={{
                  transitionDelay: open ? `${120 + index * 45}ms` : "0ms",
                }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex min-h-[54px] items-center justify-between gap-3 overflow-hidden rounded-[16px] border px-4 transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-primary ${
                    active
                      ? "border-[#C9DCF5] bg-linear-to-r from-[#EAF2FF] to-[#DCE9FA] shadow-[0_3px_10px_rgba(36,85,143,0.055)]"
                      : "border-transparent hover:border-[#DFE9F6] hover:bg-[#EEF4FC]"
                  }`}
                >
                  {/* Link Title */}

                  <span
                    className={`font-heading text-[17px] leading-tight font-semibold tracking-[-0.035em] transition-all duration-300 group-hover:translate-x-1 ${
                      active
                        ? "text-[#173D70]"
                        : "text-[#101D30] group-hover:text-[#24558F]"
                    }`}
                  >
                    {link.name}
                  </span>

                  {/* Navigation Arrow */}

                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      active
                        ? "border border-white/90 bg-white/80 text-[#24558F]"
                        : "text-[#8297B3] group-hover:bg-white group-hover:text-[#24558F]"
                    }`}
                  >
                    <ChevronRight
                      size={17}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* ==========================================
            ACCOUNT
        ========================================== */}

        <div
          className={`mt-6 border-t border-[#DFE8F4] pt-6 transition-all duration-500 ease-out motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
          style={{
            transitionDelay: open ? `${150 + navLinks.length * 45}ms` : "0ms",
          }}
        >
          <div className="mb-4 flex items-center gap-3 px-3">
            <span aria-hidden="true" className="h-px w-5 bg-[#7399C9]" />

            <p className="font-sans text-[11px] font-bold tracking-[0.16em] text-[#24558F] uppercase">
              Your Account
            </p>
          </div>

          <Link
            href="/account"
            onClick={onClose}
            aria-current={accountActive ? "page" : undefined}
            className={`group flex items-center gap-3.5 rounded-[19px] border p-3.5 transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-primary ${
              accountActive
                ? "border-[#B8CDE8] bg-[#E5EEF9]"
                : "border-[#DCE6F3] bg-[#F1F6FD] hover:border-[#B8CDE8] hover:bg-[#EAF2FF]"
            }`}
          >
            {/* Account Icon */}

            <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#D6E2F2] bg-linear-to-br from-[#F8FBFF] to-[#DCE9FA] text-[#173D70] shadow-[0_3px_8px_rgba(36,85,143,0.05)] transition-all duration-300 group-hover:border-[#A9C8F5]">
              <UserRound
                size={23}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </span>

            {/* Account Details */}

            <span className="min-w-0 flex-1">
              <span className="block font-heading text-[16px] font-bold tracking-[-0.035em] text-[#080F1B]">
                My Account
              </span>

              <span className="mt-1 block font-sans text-[12px] leading-relaxed font-medium text-muted">
                Orders, documents &amp; profile
              </span>
            </span>

            <ChevronRight
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
              className="shrink-0 text-[#5083C2] transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </nav>

      {/* ==========================================
          RESEARCH DISCLAIMER
      ========================================== */}

      <footer
        className={`shrink-0 px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] transition-all duration-500 ease-out motion-reduce:transition-none sm:px-5 ${
          open
            ? "translate-y-0 opacity-100 delay-300"
            : "translate-y-3 opacity-0"
        }`}
      >
        <div className="relative isolate overflow-hidden rounded-[20px] border border-[#D6E2F2] bg-linear-to-br from-[#F1F6FD] via-[#EAF2FF] to-[#DCE9FA] p-4">
          {/* Soft Light */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#FFFFFF_0%,transparent_70%)] opacity-65"
          />

          <div className="flex items-start gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-[13px] border border-white bg-white/80 text-[#24558F] shadow-[0_3px_8px_rgba(36,85,143,0.06)]">
              <FlaskConical size={21} strokeWidth={1.6} aria-hidden="true" />
            </span>

            <div className="min-w-0">
              <h3 className="font-heading text-[14px] font-bold tracking-[-0.025em] text-[#101D30]">
                Research Use Only
              </h3>

              <p className="mt-1.5 font-sans text-[12px] leading-[1.7] font-medium text-[#526176]">
                For laboratory and in-vitro research only. Not for human or
                animal consumption.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </aside>
  </div>
);
}

export default function Header() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { openCart, itemCount, hydrated } = useCart();
  const cartCount = hydrated ? itemCount : 0;

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frameId: number | null = null;

    const updateHeader = () => {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(difference) >= 10) {
        setHidden(difference > 0);
        lastY = currentY;
      }

      frameId = null;
    };

    const onScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);

    const frameId = window.requestAnimationFrame(() => {
      setScrolled(window.scrollY > 80);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  const isHidden = hidden && !searchOpen && !menuOpen;

  return (
    <>
      <header
        className={`site-header-wrapper fixed inset-x-0 top-0 z-50 w-full ${isHidden ? "header-hidden" : "header-visible"} ${scrolled ? "header-scrolled" : "header-at-top"}`}
      >
        <div className="site-top-bar">
          <TopBar />
        </div>

        <div className="px-3 pt-2 sm:px-6">
          {/* Existing Navigation */}
          <div
            className={`site-header-container relative isolate mx-auto w-full rounded-full border border-white/80 shadow-[0_6px_24px_rgba(100,80,45,0.06),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.65)] backdrop-saturate-[120%] ${
              scrolled
                ? "max-w-5xl bg-white/70 backdrop-blur-[14px]"
                : "max-w-7xl bg-white/40 backdrop-blur-[3px]"
            }`}
          >
            <div className="grid h-[55px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 lg:h-[68px] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-8">
              <Link
                href="/"
                aria-label="Pep Dept"
                className="flex min-w-0 items-center"
              >
                <Image
                  src="/assets-d/pep-dept.png"
                  alt="Pep Dept"
                  width={200}
                  height={64}
                  priority
                  className="h-auto w-[100px] max-w-full object-contain lg:w-[120px]"
                />
              </Link>

              {/* Desktop Navigation */}
              <nav
                aria-label="Main navigation"
                className="hidden items-center justify-center gap-6 lg:flex"
              >
                {navLinks.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href ||
                        pathname.startsWith(`${link.href}/`);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative whitespace-nowrap py-2 font-sans text-md font-semibold transition-colors duration-300 ${active ? "text-primary-dark" : "text-text hover:text-primary-dark"}`}
                    >
                      {link.name}

                      <span
                        className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ${active ? "w-5 opacity-100" : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"}`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Header Actions */}
              <div className="flex items-center justify-end gap-1.5 sm:gap-2">
                {/* Search */}

                <button
                  type="button"
                  data-header-search-trigger
                  onClick={() => {
                    setSearchOpen((current) => !current);
                    setMenuOpen(false);
                  }}
                  aria-label={searchOpen ? "Close search" : "Open search"}
                  aria-expanded={searchOpen}
                  aria-controls="header-search"
                  className={`group flex size-10 shrink-0 items-center justify-center rounded-full border shadow-[0_2px_6px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-11 ${
                    searchOpen
                      ? "border-[#101D30] bg-[#101D30] text-white"
                      : "border-[#E2E8F0] bg-white/85 text-[#101D30]"
                  }`}
                >
                  {searchOpen ? (
                    <X
                      size={21}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:rotate-90"
                    />
                  ) : (
                    <Search
                      size={21}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </button>

                {/* Shopping Cart */}

                <button
                  type="button"
                  onClick={openCart}
                  aria-label={`Open shopping cart, ${cartCount} items`}
                  className="group relative flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/85 text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-11"
                >
                  <ShoppingCart
                    size={22}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />

                  {/* Cart Counter */}

                  <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-1 font-sans text-[11px] leading-none font-extrabold text-white shadow-[0_2px_6px_rgba(8,15,27,0.15)] ring-2 ring-[#F8FAFC]">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                </button>

                {/* Account */}

                <Link
                  href="/account"
                  aria-label="My account"
                  className="group hidden size-11 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/85 text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.05)] backdrop-blur-md transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex"
                >
                  <UserRound
                    size={22}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </Link>

                {/* Mobile Menu */}

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(true);
                    setSearchOpen(false);
                  }}
                  aria-label="Open navigation menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-navigation"
                  className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-[#263950] bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_3px_10px_rgba(8,15,27,0.12)] transition-all duration-300 hover:border-[#42648F] hover:shadow-[0_5px_14px_rgba(8,15,27,0.20)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-11 lg:hidden"
                >
                  <Menu
                    size={23}
                    strokeWidth={1.9}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
