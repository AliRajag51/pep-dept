"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  PackageSearch,
  FlaskConical,
  TrendingUp,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

const availableProducts = products.filter(
  (product) => product.active !== false
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));

/* ==========================================
   PRODUCT RESULT
========================================== */

function ProductResult({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const variants = product.variants || [];
  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const inStock =
    Boolean(variant) &&
    variant?.inStock !== false &&
    (variant?.stock == null || Number(variant.stock) > 0);

  return (
    <Link
      href={`/products/${product.slug}`}
      onClick={onClose}
      className="group flex min-w-0 items-center gap-3 rounded-[18px] p-2 transition-all duration-300 hover:bg-[#E9F0FA] focus-visible:outline-2 focus-visible:outline-primary sm:gap-4 sm:p-2.5"
    >
      {/* Product Image */}

      <div className="relative size-[58px] shrink-0 overflow-hidden rounded-[14px] border border-[#E2E8F0] bg-[#F1F4F8] transition-colors duration-300 group-hover:border-[#B8CDE8] sm:size-[68px] sm:rounded-[16px]">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="68px"
            className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={26}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[#94A3B8]"
            />
          </div>
        )}
      </div>

      {/* Product Details */}

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 font-heading text-[15px] leading-tight font-bold tracking-[-0.035em] text-[#080F1B] transition-colors duration-300 group-hover:text-[#24558F] sm:text-[17px]">
          {product.name}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          {/* Strength */}

          {variant?.label && (
            <span className="inline-flex items-center rounded-md border border-[#D6E2F2] bg-[#E5EEF9] px-2 py-1 font-sans text-xs leading-none font-bold text-[#173D70] transition-colors duration-300 group-hover:border-[#BDD2EF] group-hover:bg-[#DCE9FA]">
              {variant.label}
            </span>
          )}

          {/* Stock Status */}

          <span
            className={`inline-flex items-center gap-1.5 font-sans text-xs font-medium ${
              inStock ? "text-[#24558F]" : "text-[#B91C1C]"
            }`}
          >
            <span
              className={`size-1.5 shrink-0 rounded-full ${
                inStock ? "bg-[#3268A8]" : "bg-[#EF4444]"
              }`}
            />

            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      {/* Pricing */}

      <div className="flex shrink-0 items-center gap-4">
        {variant?.price != null && (
          <span className="font-heading text-[16px] font-extrabold tracking-[-0.035em] text-[#101D30] tabular-nums sm:text-[18px]">
            {formatPrice(variant.price)}
          </span>
        )}

        {/* Interactive Arrow */}

        <span className="relative hidden size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#DCE3ED] bg-white/90 text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.04)] transition-all duration-300 group-hover:border-[#101D30] group-hover:bg-[#101D30] group-hover:text-white group-hover:shadow-[0_4px_10px_rgba(8,15,27,0.15)] sm:flex">
          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className="absolute transition-transform duration-300 motion-safe:group-hover:translate-x-8 motion-safe:group-hover:-translate-y-8"
          />

          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className="absolute -translate-x-8 translate-y-8 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
          />
        </span>
      </div>
    </Link>
  );
}

/* ==========================================
   HEADER SEARCH
========================================== */

export default function HeaderSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Search Logic */

  const searchResults = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return [];

    return availableProducts
      .map((product) => {
        const name = product.name?.toLowerCase() || "";
        const slug = product.slug?.toLowerCase() || "";

        const searchableText = [
          product.name,
          product.slug,
          product.category,
          product.description,
          product.badge,
          ...(product.variants || []).map((variant) => variant.label),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!searchableText.includes(search)) return null;

        const score =
          name === search
            ? 100
            : name.startsWith(search)
              ? 80
              : name.includes(search)
                ? 60
                : slug.includes(search)
                  ? 40
                  : 20;

        return { ...product, searchScore: score };
      })
      .filter(
        (result): result is Product & { searchScore: number } => result !== null
      )
      .sort((a, b) => b.searchScore - a.searchScore);
  }, [query]);

  /* Suggested Products */

  const suggestedProducts = useMemo(() => {
    const featured = availableProducts.filter((product) =>
      /featured|best.?sell|popular/i.test(product.badge || "")
    );

    return (featured.length ? featured : availableProducts).slice(0, 2);
  }, []);

  /* Close Search */

  const closeSearch = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  /* Auto Focus */

  useEffect(() => {
    if (!open) return;

    const timeout = setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 100);

    return () => clearTimeout(timeout);
  }, [open]);

  /* Outside Click & Escape */

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-header-search-trigger]")) return;

      if (!panelRef.current?.contains(event.target)) {
        closeSearch();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeSearch]);

  /* Submit Search */

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!searchResults.length) return;

    router.push(`/products/${searchResults[0].slug}`);
    closeSearch();
  };

  const hasQuery = Boolean(query.trim());

  const displayedProducts = hasQuery
    ? searchResults.slice(0, 3)
    : suggestedProducts;

  return (
    <div
      ref={panelRef}
      id="header-search"
      role="region"
      aria-label="Product search"
      aria-hidden={!open}
      inert={!open}
      className={`absolute top-full left-1/2 z-[100] mt-3 flex max-h-[calc(100dvh-150px)] w-[calc(100%_-_24px)] max-w-[650px] origin-top -translate-x-1/2 flex-col overflow-hidden rounded-[24px] border border-white/85 bg-[#F8FAFC]/85 shadow-[0_18px_60px_rgba(8,15,27,0.14),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(255,255,255,0.5)] backdrop-blur-[20px] backdrop-saturate-[130%] backdrop-brightness-[1.04] transition-all duration-300 ease-out motion-reduce:transition-none sm:rounded-[28px] ${
        open
          ? "visible translate-y-0 scale-100 opacity-100"
          : "invisible -translate-y-3 scale-[0.97] opacity-0"
      }`}
    >
      {/* Search Input Area */}

      <div className="shrink-0 p-3 pb-0 sm:p-4 sm:pb-0">
        <div className="flex items-center gap-2.5">
          <form
            onSubmit={handleSearch}
            role="search"
            className="min-w-0 flex-1"
          >
            <div className="group/search flex h-[52px] items-center gap-3 rounded-full border border-[#DCE3ED] bg-[#F1F4F8] pr-1.5 pl-4 transition-all duration-300 focus-within:border-[#3268A8] focus-within:bg-white focus-within:ring-[3px] focus-within:ring-[#94B8E8]/25 sm:h-[56px] sm:pl-5">
              <Search
                size={21}
                strokeWidth={1.8}
                aria-hidden="true"
                className="shrink-0 text-[#526A8A] transition-colors duration-300 group-focus-within/search:text-[#173D70]"
              />

              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>

              <input
                ref={inputRef}
                id="product-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search peptides..."
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent font-sans text-base font-medium text-[#080F1B] outline-none placeholder:font-normal placeholder:text-[#748399] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Input */}

              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#64748B] transition-colors duration-300 hover:bg-[#E2E8F0] hover:text-[#080F1B]"
                >
                  <X size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              )}

              {/* Submit Button */}

              <button
                type="submit"
                disabled={!searchResults.length}
                aria-label="Open first matching product"
                className="group flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] text-white shadow-[0_3px_10px_rgba(8,15,27,0.14)] transition-all duration-300 enabled:hover:scale-105 enabled:hover:shadow-[0_5px_14px_rgba(8,15,27,0.22)] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-[42px]"
              >
                <ArrowRight
                  size={20}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-enabled:group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </button>
            </div>
          </form>

          {/* Close Panel */}

          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="group flex size-10 shrink-0 items-center justify-center rounded-full border border-[#DCE3ED] bg-white/90 text-[#101D30] shadow-[0_2px_6px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#101D30] hover:bg-[#101D30] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-11"
          >
            <X
              size={20}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none"
            />
          </button>
        </div>
      </div>

      {/* ==========================================
        SEARCH RESULTS
    ========================================== */}

      <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 [scrollbar-color:#CBD5E1_transparent] [scrollbar-width:thin] sm:px-4">
        {/* Results Heading */}

        <header className="mb-2 flex items-center justify-between gap-3 px-2">
          <h3 className="flex items-center gap-2 font-heading text-[15px] font-bold tracking-[-0.025em] text-[#080F1B]">
            {hasQuery ? (
              <PackageSearch
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#24558F]"
              />
            ) : (
              <TrendingUp
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[#24558F]"
              />
            )}

            {hasQuery ? "Search Results" : "Suggested for You"}
          </h3>

          {hasQuery && (
            <span
              aria-live="polite"
              className="font-sans text-[13px] font-medium text-muted"
            >
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "result" : "results"}
            </span>
          )}
        </header>

        {/* Product List */}

        {displayedProducts.length > 0 ? (
          <div className="divide-y divide-[#DCE3ED]/80">
            {displayedProducts.map((product) => (
              <ProductResult
                key={product.id}
                product={product}
                onClose={closeSearch}
              />
            ))}
          </div>
        ) : (
          /* Empty State */

          <div className="flex flex-col items-center px-4 py-7 text-center">
            <div className="mb-3 flex size-14 items-center justify-center rounded-full border border-[#D6E2F2] bg-linear-to-br from-[#F1F6FD] to-[#DCE9FA] shadow-[0_3px_10px_rgba(36,85,143,0.06)]">
              <PackageSearch
                size={27}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-[#24558F]"
              />
            </div>

            <h3 className="font-heading text-[19px] font-extrabold tracking-[-0.035em] text-[#080F1B]">
              No matches found.
            </h3>

            <p className="mt-1.5 font-sans text-sm text-muted">
              Try a different product name or strength.
            </p>

            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="mt-3 font-sans text-sm font-bold text-[#24558F] underline decoration-[#94B8E8] underline-offset-4 transition-colors duration-300 hover:text-[#080F1B] hover:decoration-[#080F1B]"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* ==========================================
        EXPLORE COLLECTION FOOTER
    ========================================== */}

      <footer className="shrink-0 border-t border-[#263950]">
        <Link
          href="/shop"
          onClick={closeSearch}
          className="group relative isolate flex items-center justify-center gap-3 overflow-hidden bg-[linear-gradient(125deg,#101D30_0%,#080F1B_45%,#030609_100%)] px-5 py-3.5 font-heading text-[15px] font-bold tracking-[-0.025em] text-white transition-colors duration-300 hover:text-[#B8D5FF]"
        >
          {/* Hover Background */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(125deg,#223B5C_0%,#172B46_45%,#101D30_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          Explore All Products
          <ArrowUpRight
            size={18}
            strokeWidth={1.9}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
          />
        </Link>
      </footer>
    </div>
  );
}
