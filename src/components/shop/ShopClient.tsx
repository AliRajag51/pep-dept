"use client";

import { useMemo, useState } from "react";
import { Search, X, ShieldCheck } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

import ProductCard from "../ProductCard";
import QuickView from "../QuickView";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

/* ==========================================
   ACTIVE PRODUCTS
========================================== */

const catalog = products.filter((product) => product.active !== false);

/* ==========================================
   PRODUCT PRICE
========================================== */

const getProductPrice = (product: Product) => {
  const price = Number(product.variants?.[product.defaultVariant ?? 0]?.price);

  return Number.isFinite(price) ? price : null;
};

/* ==========================================
   SHOP CLIENT
========================================== */

export default function ShopClient({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  /* ==========================================
     SEARCH & SORT
  ========================================== */

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = catalog.filter((product) => {
      if (!term) return true;

      const searchableText = [
        product.name,
        product.slug,
        product.category,
        product.description,
        ...(product.variants ?? []).map((variant) => variant.label),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });

    switch (sort) {
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      case "price-low":
        return result.sort(
          (a, b) =>
            (getProductPrice(a) ?? Infinity) - (getProductPrice(b) ?? Infinity)
        );

      case "price-high":
        return result.sort(
          (a, b) =>
            (getProductPrice(b) ?? -Infinity) -
            (getProductPrice(a) ?? -Infinity)
        );

      default:
        return result;
    }
  }, [search, sort]);

  return (
    <main className="min-h-screen bg-white">
      {/* ==========================================
        PAGE HERO
    ========================================== */}

      <PageHero
        title="Research"
        highlight="Compounds."
        description="Explore our collection of premium research peptides."
        variant="shop"
      />

      {/* ==========================================
        PRODUCT COLLECTION
    ========================================== */}

      <section
        id="shop-products"
        aria-label="Shop products"
        className="relative isolate px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          {/* ==========================================
            SEARCH & SORT
        ========================================== */}

          <div className="relative z-30 flex min-w-0 flex-col gap-3 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pb-6">
            {/* Search Input */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[420px]">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>

              {/* Search Icon */}

              <Search
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-[#647D9F] transition-colors duration-300 group-focus-within/search:text-[#24558F] sm:left-5"
              />

              {/* Search Field */}

              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-[#DCE5F3] bg-[#F1F5FC] pr-12 pl-12 font-sans text-base font-medium tracking-[-0.01em] text-[#080F1B] shadow-[inset_0_1px_2px_rgba(15,23,42,0.025)] transition-all duration-300 outline-none placeholder:text-[#748399] hover:border-[#B8C8DE] focus:border-[#3268A8] focus:bg-[#F8FAFF] sm:h-[52px] sm:pl-13 sm:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Search */}

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE6F3] bg-white text-[#173D70] transition-all duration-300 hover:border-[#B8CDE8] hover:bg-[#E5EEF9] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <X size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}

            <div className="relative w-full shrink-0 sm:w-[210px]">
              <CustomSelect
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                placeholder="Sort products"
                className="w-full sm:w-[210px] sm:shrink-0"
                options={[
                  { value: "featured", label: "Featured" },
                  { value: "name", label: "Name A–Z" },
                  { value: "price-low", label: "Price: Low to High" },
                  { value: "price-high", label: "Price: High to Low" },
                ]}
              />
            </div>
          </div>

          {/* ==========================================
            PRODUCT GRID
        ========================================== */}

          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-8 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            /* ==========================================
              NO PRODUCTS FOUND
          ========================================== */

            <div className="relative isolate mt-6 flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-[#E1E7F3] bg-linear-to-br from-[#F8FAFE] via-[#F3F6FD] to-[#EFEDFA] px-5 py-12 text-center sm:mt-8 sm:min-h-[380px] sm:rounded-[32px]">
              {/* Search Icon */}

              <div className="relative flex size-[76px] items-center justify-center rounded-[22px] border border-[#DCE6F3] bg-linear-to-br from-[#F8FBFF] to-[#E5EEF9] shadow-[0_5px_16px_rgba(36,85,143,0.06)]">
                <Search
                  size={31}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#24558F]"
                />
              </div>

              {/* Heading */}

              <h2 className="mt-6 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B] sm:text-[32px]">
                No matching <span className="">products.</span>
              </h2>

              {/* Description */}

              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed font-medium text-muted sm:text-base">
                Try searching for another product or strength.
              </p>

              {/* Reset Button */}

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSort("featured");
                }}
                className="btn-primary mt-6 h-12! px-7! text-sm!"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* ==========================================
            RESEARCH DISCLAIMER
        ========================================== */}

          <div className="mt-10 flex items-start justify-center gap-2.5 border-t border-[#E2E8F0] pt-5 sm:mt-12 sm:items-center sm:pt-6">
            <ShieldCheck
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#24558F] sm:mt-0"
            />

            <p className="font-sans text-[12px] leading-relaxed font-medium text-muted sm:text-[13px]">
              All products are intended for{" "}
              <strong className="font-semibold text-[#101D30]">
                scientific and laboratory research only.
              </strong>{" "}
              Not for human or veterinary use.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
        PRODUCT QUICK VIEW
    ========================================== */}

      {quickViewProduct && (
        <QuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}
