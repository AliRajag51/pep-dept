"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";

import {
  Check,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Search,
  Truck,
  Signal,
  Wifi,
  BatteryFull,
  Hash,
} from "lucide-react";

interface DemoOrder {
  id: string;
  email: string;
  status: keyof typeof statusLabels;
  carrier: string;
  eta: string;
  items: { name: string; qty: number }[];
}

const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "ORD-1042",
    email: "demo@yourshop.com",
    status: "out_for_delivery",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "BPC-157", qty: 1 }],
  },
  {
    id: "ORD-1033",
    email: "sara@example.com",
    status: "shipped",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "TB-500", qty: 1 }],
  },
  {
    id: "ORD-1001",
    email: "ali@example.com",
    status: "delivered",
    carrier: "Demo carrier",
    eta: "Delivered (demo)",
    items: [{ name: "GHK-Cu", qty: 1 }],
  },
];

const STEPS = [
  {
    key: "placed",
    label: "Order Placed",
    description: "Your order has been received.",
    icon: Package,
  },
  {
    key: "packed",
    label: "Packed",
    description: "Your order is prepared for shipping.",
    icon: PackageCheck,
  },
  {
    key: "shipped",
    label: "Shipped",
    description: "Your package is on its way.",
    icon: Truck,
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    description: "Your package is with the delivery carrier.",
    icon: MapPin,
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Your package has arrived.",
    icon: Check,
  },
];

const statusLabels = {
  placed: "Order Placed",
  packed: "Order Packed",
  shipped: "On Its Way",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

/* ==========================================
   PREMIUM SILVER BLUE PHONE FRAME
========================================== */

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      {/* Silent Button */}

      <span className="absolute top-[85px] -left-[3px] h-7 w-1 rounded-l-md bg-linear-to-b from-[#C7DAF3] via-[#809AC0] to-[#ABC0DE]" />

      {/* Volume Buttons */}

      <span className="absolute top-[130px] -left-[3px] h-12 w-1 rounded-l-md bg-linear-to-b from-[#C7DAF3] via-[#809AC0] to-[#ABC0DE]" />

      <span className="absolute top-[190px] -left-[3px] h-12 w-1 rounded-l-md bg-linear-to-b from-[#C7DAF3] via-[#809AC0] to-[#ABC0DE]" />

      {/* Power Button */}

      <span className="absolute top-[155px] -right-[3px] h-16 w-1 rounded-r-md bg-linear-to-b from-[#C7DAF3] via-[#809AC0] to-[#ABC0DE]" />

      {/* Silver Blue Metallic Frame */}

      <div className="relative rounded-[48px] border-2 border-[#809AC0] bg-[linear-gradient(135deg,#F2F4FF_0%,#ABC0DE_18%,#E8F0FE_40%,#809AC0_65%,#DCE9FA_85%,#6994C9_100%)] p-[5px] shadow-[0_35px_70px_rgba(15,23,42,0.18),0_10px_25px_rgba(15,23,42,0.12),inset_0_1px_2px_rgba(255,255,255,0.85)]">
        {/* Black Bezel */}

        <div className="rounded-[43px] bg-[#080F1B] p-[7px]">
          {/* Phone Screen */}

          <div className="relative flex h-[500px] flex-col overflow-hidden rounded-[36px] bg-[#FBFCFF] sm:h-[560px]">
            {/* Status Bar */}

            <div className="relative z-30 flex h-12 shrink-0 items-center justify-between bg-[#F5F8FE] px-5 text-[#080F1B]">
              <span className="font-sans text-xs font-bold">9:41</span>

              {/* Dynamic Island */}

              <div className="absolute top-2.5 left-1/2 flex h-[25px] w-[90px] -translate-x-1/2 items-center justify-end rounded-full bg-[#030609] px-2">
                <span className="size-2.5 rounded-full border border-[#233450] bg-[#111827]" />
              </div>

              {/* Status Icons */}

              <div className="flex items-center gap-1">
                <Signal size={14} strokeWidth={2.2} />
                <Wifi size={14} strokeWidth={2.2} />
                <BatteryFull size={18} strokeWidth={1.8} />
              </div>
            </div>

            {/* Scrollable Screen */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>

            {/* Home Indicator */}

            <div className="flex h-6 shrink-0 items-center justify-center bg-[#FBFCFF]">
              <span className="h-[4px] w-[105px] rounded-full bg-[#080F1B]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   TRACKING PHONE
========================================== */

function TrackingPhone({
  phase,
  order,
  currentStep,
  progress,
}: {
  phase: string;
  order: DemoOrder | null;
  currentStep: number;
  progress: number;
}) {
  return (
    <aside
      aria-label="Order tracking preview"
      className="relative mx-auto w-full min-w-0"
    >
      <PhoneFrame>
        {/* ==========================================
            PHONE APP HEADER
        ========================================== */}

        <header className="relative isolate overflow-hidden border-b border-[#DFE7F4] bg-linear-to-br from-[#F5F8FE] via-[#F2F4FF] to-[#E5EAFB] px-5 pt-3 pb-5">
          <div className="flex items-center justify-between gap-3">
            {/* Pep Dept Branding */}

            <Link
              href="/"
              aria-label="Pep Dept homepage"
              className="font-heading text-[23px] leading-none font-extrabold tracking-[-0.075em] text-[#080F1B]"
            >
              Pep Dept.
            </Link>

            <span className="flex size-9 items-center justify-center rounded-full border border-[#B8CCE6] bg-white/75 text-[#234F86] shadow-sm">
              <Package size={18} strokeWidth={1.7} />
            </span>
          </div>

          <p className="mt-4 font-sans text-[10px] font-bold tracking-[0.16em] text-[#234F86] uppercase">
            Shipment Tracking
          </p>
        </header>

        <div aria-live="polite" aria-busy={phase === "loading"}>
          {/* ==========================================
              IDLE STATE
          ========================================== */}

          {phase === "idle" && (
            <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden px-5 py-7 text-center sm:min-h-[380px]">
              {/* Package Illustration */}

              <div className="relative flex size-[116px] items-center justify-center">
                {/* Main Icon */}

                <div className="relative flex size-[84px] items-center justify-center rounded-full border border-white bg-linear-to-br from-[#FBFCFF] via-[#E8F0FE] to-[#DCE9FA] shadow-[0_10px_25px_rgba(15,23,42,0.12),inset_0_1px_2px_rgba(255,255,255,0.9)]">
                  <PackageSearch
                    size={39}
                    strokeWidth={1.4}
                    className="text-[#234F86]"
                  />
                </div>
              </div>

              <h3 className="mt-7 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B]">
                Ready to <span className="text-[#234F86]">Track.</span>
              </h3>

              <p className="mt-3 max-w-[220px] font-sans text-[13px] leading-[1.75] font-medium text-[#526176]">
                Enter your order details to view shipment progress.
              </p>
            </div>
          )}

          {/* ==========================================
              LOADING STATE
          ========================================== */}

          {phase === "loading" && (
            <div className="flex min-h-[320px] flex-col items-center justify-center px-5 text-center sm:min-h-[380px]">
              <div className="flex size-24 items-center justify-center rounded-full border border-[#DFE7F4] bg-[#F2F4FF]">
                <span className="size-12 animate-spin rounded-full border-[3px] border-[#DCE9FA] border-t-[#173D70] motion-reduce:animate-none" />
              </div>

              <h3 className="mt-6 font-heading text-[22px] font-bold tracking-[-0.04em] text-[#080F1B]">
                Finding Your Order.
              </h3>

              <p className="mt-2 font-sans text-[13px] text-[#526176]">
                Checking your order details...
              </p>
            </div>
          )}

          {/* ==========================================
              ORDER NOT FOUND
          ========================================== */}

          {phase === "missing" && (
            <div className="flex min-h-[320px] flex-col items-center justify-center px-5 text-center sm:min-h-[380px]">
              <span className="flex size-20 items-center justify-center rounded-full border border-[#DFE7F4] bg-linear-to-br from-[#FBFCFF] to-[#E5EAFB] text-[#234F86]">
                <Search size={34} strokeWidth={1.5} />
              </span>

              <h3 className="mt-6 font-heading text-[23px] font-bold tracking-[-0.04em] text-[#080F1B]">
                Order Not Found.
              </h3>

              <p className="mt-3 max-w-[230px] font-sans text-[13px] leading-[1.75] text-[#526176]">
                Check your order number and billing email, then try again.
              </p>
            </div>
          )}

          {/* ==========================================
              ORDER FOUND
          ========================================== */}

          {phase === "found" && order && (
            <div className="px-4 py-5">
              {/* Current Status */}

              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE7F4] bg-[#F2F4FF] px-3 py-1.5 font-sans text-[9px] font-bold tracking-wider text-[#234F86] uppercase">
                  <span className="size-1.5 rounded-full bg-[#376497] motion-safe:animate-pulse" />
                  Demo Shipment
                </span>

                <h3 className="mt-3 font-heading text-[25px] leading-tight font-bold tracking-[-0.045em] text-[#080F1B]">
                  {statusLabels[order.status]}
                </h3>

                <p className="mt-1.5 font-mono text-xs font-semibold text-[#526176]">
                  {order.id}
                </p>
              </div>

              {/* Delivery Progress */}

              <div className="mt-5 rounded-[18px] border border-[#DFE7F4] bg-linear-to-br from-[#FBFCFF] to-[#E8F0FE] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold text-[#111827]">
                    Shipment Progress
                  </span>

                  <span className="font-heading text-[13px] font-bold text-[#234F86]">
                    {Math.round(progress)}%
                  </span>
                </div>

                {/* Progress Bar */}

                <div
                  role="progressbar"
                  aria-label="Shipment progress"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-3 h-2 overflow-hidden rounded-full bg-[#DFE7F4]"
                >
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#234F86] via-[#376497] to-[#ABC0DE] transition-[width] duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Carrier & Delivery */}

                <div className="mt-4 grid grid-cols-2 divide-x divide-[#B8CCE6] border-t border-[#DFE7F4] pt-3">
                  <div className="pr-2">
                    <p className="text-[10px] text-[#526176]">Carrier</p>

                    <p className="mt-1 text-xs font-semibold text-[#111827]">
                      {order.carrier}
                    </p>
                  </div>

                  <div className="pl-3">
                    <p className="text-[10px] text-[#526176]">Delivery</p>

                    <p className="mt-1 text-xs font-semibold text-[#111827]">
                      {order.eta}
                    </p>
                  </div>
                </div>
              </div>

              {/* ==========================================
                  SHIPMENT TIMELINE
              ========================================== */}

              <section className="mt-6">
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="font-heading text-[15px] font-bold tracking-tight text-[#080F1B]">
                    Shipment Journey
                  </h4>

                  <span className="font-sans text-[11px] font-bold text-[#234F86]">
                    {currentStep + 1}/{STEPS.length}
                  </span>
                </div>

                <ol>
                  {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const completed = index < currentStep;
                    const current = index === currentStep;
                    const reached = index <= currentStep;
                    const last = index === STEPS.length - 1;

                    return (
                      <li
                        key={step.key}
                        aria-current={current ? "step" : undefined}
                        className="flex gap-3"
                      >
                        {/* Timeline Indicator */}

                        <div className="flex flex-col items-center">
                          <span
                            className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              completed
                                ? "border-[#173D70] bg-linear-to-br from-[#376497] to-[#234F86] text-white"
                                : current
                                  ? "border-[#ABC0DE] bg-linear-to-br from-[#E8F0FE] to-[#DCE9FA] text-[#173D70]"
                                  : "border-[#DFE7F4] bg-[#F5F8FE] text-[#64748B]"
                            }`}
                          >
                            {completed ? (
                              <Check size={16} strokeWidth={2.2} />
                            ) : (
                              <Icon size={16} strokeWidth={1.7} />
                            )}
                          </span>

                          {!last && (
                            <span
                              className={`min-h-9 w-[2px] flex-1 ${
                                completed ? "bg-[#6994C9]" : "bg-[#DFE7F4]"
                              }`}
                            />
                          )}
                        </div>

                        {/* Timeline Content */}

                        <div className="min-w-0 flex-1 pt-1 pb-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p
                              className={`font-sans text-xs font-bold ${
                                reached ? "text-[#111827]" : "text-[#526176]"
                              }`}
                            >
                              {step.label}
                            </p>

                            {current && (
                              <span className="rounded-full border border-[#DFE7F4] bg-[#E8F0FE] px-2 py-0.5 text-[8px] font-bold text-[#234F86]">
                                {last ? "Completed" : "Current"}
                              </span>
                            )}
                          </div>

                          <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#526176]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* ==========================================
                  ORDER ITEMS
              ========================================== */}

              <section className="mt-3 rounded-2xl border border-[#DFE7F4] bg-[#F5F8FE] p-3.5">
                <div className="mb-3 flex items-center gap-2">
                  <Package
                    size={16}
                    strokeWidth={1.7}
                    className="text-[#234F86]"
                  />

                  <h4 className="font-heading text-xs font-bold text-[#111827]">
                    Order Items
                  </h4>
                </div>

                <ul className="space-y-2">
                  {order.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="font-sans text-[12px] font-medium text-[#233450]">
                        {item.name}
                      </span>

                      <span className="font-sans text-[12px] font-bold text-[#234F86]">
                        ×{item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="mt-4 text-center font-sans text-[10px] leading-relaxed text-[#526176]">
                Sample tracking record. Not live carrier information.
              </p>
            </div>
          )}
        </div>
      </PhoneFrame>
    </aside>
  );
}

export default function OrderTracker() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [phase, setPhase] = useState("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!orderNumber.trim() || !email.trim()) return;

    setPhase("loading");
    setOrder(null);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const number = orderNumber.trim().replace(/^#/, "").toLowerCase();

    const billingEmail = email.trim().toLowerCase();

    const found = DEMO_ORDERS.find(
      (item) =>
        (item.id.toLowerCase() === number ||
          item.id.toLowerCase().replace("ord-", "") === number) &&
        item.email.toLowerCase() === billingEmail
    );

    setOrder(found || null);
    setPhase(found ? "found" : "missing");
  }

  const currentStep = order
    ? STEPS.findIndex((step) => step.key === order.status)
    : -1;

  const progress =
    currentStep >= 0 ? (currentStep / (STEPS.length - 1)) * 100 : 0;

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-white">
      <section className="px-4 pt-[calc(var(--header-offset,88px)+32px)] pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* ==========================================
        TRACKING CONTENT
    ========================================== */}

          <div className="min-w-0">
            {/* Page Heading */}

            <header className="text-center lg:text-left">
              <h1 className="section-heading text-[#080F1B]">
                Track Your <span>Order.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-md font-sans text-[15px] leading-relaxed font-medium tracking-[-0.015em] text-[#526176] sm:text-[17px] lg:mx-0">
                Stay informed and follow your shipment along the way.
              </p>
            </header>

            {/* ==========================================
          TRACKING FORM
      ========================================== */}

            <div className="relative isolate mt-7 overflow-hidden rounded-[26px] border border-[#DFE7F4] bg-linear-to-br from-[#FBFCFF] via-white to-[#F2F4FF] p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:rounded-[30px] sm:p-7">
              {/* Form Header */}

              <div className="mb-6 flex items-center gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[15px] border border-[#DFE7F4] bg-linear-to-br from-[#F5F8FE] to-[#DCE9FA] text-[#234F86] shadow-[0_3px_10px_rgba(15,23,42,0.07)]">
                  <Package size={24} strokeWidth={1.7} />
                </span>

                <div>
                  <h2 className="font-heading text-[19px] leading-tight font-bold tracking-[-0.035em] text-[#080F1B] sm:text-[22px]">
                    Locate Your Shipment
                  </h2>

                  <p className="mt-1 font-sans text-[13px] leading-relaxed font-medium text-[#526176] sm:text-sm">
                    Use the details from your order confirmation.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* ==========================================
              ORDER NUMBER
          ========================================== */}

                <div>
                  <label
                    htmlFor="order-number"
                    className="mb-2.5 block font-sans text-[14px] font-bold text-[#111827]"
                  >
                    Order Number
                  </label>

                  <div className="group/input relative">
                    <Package
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#376497] transition-colors duration-300 group-focus-within/input:text-[#173D70]"
                    />

                    <input
                      id="order-number"
                      type="text"
                      required
                      autoComplete="off"
                      value={orderNumber}
                      onChange={(event) => setOrderNumber(event.target.value)}
                      placeholder="Enter your order number"
                      className="h-[52px] w-full rounded-2xl border border-[#DFE7F4] bg-[#F5F8FE] pr-4 pl-12 font-sans text-base font-medium text-[#111827] transition-all duration-300 outline-none placeholder:text-[#64748B] hover:border-[#B8CCE6] focus:border-[#234F86] focus:bg-white sm:text-[15px]"
                    />
                  </div>
                </div>

                {/* ==========================================
              BILLING EMAIL
          ========================================== */}

                <div>
                  <label
                    htmlFor="billing-email"
                    className="mb-2.5 block font-sans text-[14px] font-bold text-[#111827]"
                  >
                    Billing Email
                  </label>

                  <div className="group/input relative">
                    <Mail
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#376497] transition-colors duration-300 group-focus-within/input:text-[#173D70]"
                    />

                    <input
                      id="billing-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email used at checkout"
                      className="h-[52px] w-full rounded-2xl border border-[#DFE7F4] bg-[#F5F8FE] pr-4 pl-12 font-sans text-base font-medium text-[#111827] transition-all duration-300 outline-none placeholder:text-[#64748B] hover:border-[#B8CCE6] focus:border-[#234F86] focus:bg-white sm:text-[15px]"
                    />
                  </div>
                </div>

                {/* ==========================================
              SUBMIT BUTTON
          ========================================== */}

                <button
                  type="submit"
                  disabled={phase === "loading"}
                  className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {phase === "loading" ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-[#173D70]/25 border-t-[#233450]" />
                      Locating Order...
                    </>
                  ) : (
                    "Track Shipment"
                  )}
                </button>

                {/* Error Message */}

                {phase === "missing" && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3.5 font-sans text-[13px] leading-relaxed font-medium text-red-700"
                  >
                    No matching demo order found. Please check your order
                    details.
                  </p>
                )}

                {/* Privacy Note */}

                <p className="flex items-center justify-center gap-2 text-center font-sans text-[12px] font-medium text-[#526176]">
                  <LockKeyhole
                    size={14}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#234F86]"
                  />
                  Your details are not stored by this demo.
                </p>
              </form>
            </div>
          </div>

          {/* ==========================================
        TRACKING PHONE
    ========================================== */}

          <div className="relative flex min-w-0 justify-center py-3">
            <TrackingPhone
              phase={phase}
              order={order}
              currentStep={currentStep}
              progress={progress}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
