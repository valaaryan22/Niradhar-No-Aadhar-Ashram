"use client";

import Script from "next/script";
import { useEffect, useMemo, useState } from "react";
import type { ISiteSettings } from "@/models/SiteSettings";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: unknown) => void) => void;
    };
  }
}

interface VerifiedReceipt {
  receiptNumber: string;
  paymentId?: string;
  orderId?: string;
  upiReferenceId?: string;
  amount: number;
  purpose: string;
  donorName: string;
  donorEmail: string;
  donorWhatsapp: string;
  donorPan?: string;
  method: "razorpay" | "upi_qr" | "bank_transfer";
  status: string;
  date: string;
}

const AUDIT_CARD_COLORS = [
  "bg-tertiary-fixed text-on-tertiary-fixed",
  "bg-primary-fixed text-on-primary-fixed",
  "bg-secondary-fixed text-on-secondary-fixed",
  "bg-surface-container text-on-surface",
];

export function DonateClient({
  settings,
  initialAmount,
  initialPurpose,
}: {
  settings: ISiteSettings;
  initialAmount?: number;
  initialPurpose?: string;
}) {
  const donateCfg = settings.donateContent;
  const presets = donateCfg.amountPresets;
  const purposes = donateCfg.purposes;

  const [selectedAmount, setSelectedAmount] = useState<number>(
    initialAmount && initialAmount > 0 ? initialAmount : 501
  );
  const [customAmount, setCustomAmount] = useState<string>(() => {
    if (
      initialAmount &&
      initialAmount > 0 &&
      !presets.some((p) => p.amount === initialAmount)
    ) {
      return String(initialAmount);
    }
    return "";
  });
  const [selectedPurpose, setSelectedPurpose] = useState<string>(() => {
    if (initialPurpose) return initialPurpose;
    return purposes[0]?.name || "General Ashram Support";
  });

  const [donorName, setDonorName] = useState("");
  const [donorWhatsapp, setDonorWhatsapp] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPan, setDonorPan] = useState("");
  const [blessingNote, setBlessingNote] = useState("");

  const [generatedQr, setGeneratedQr] = useState<string>("");
  const [upiUri, setUpiUri] = useState<string>("");
  const [qrMode, setQrMode] = useState<"custom" | "dynamic">(
    settings.upiQrImageUrl ? "custom" : "dynamic"
  );
  const [qrZoomed, setQrZoomed] = useState(false);

  const [copyFeedback, setCopyFeedback] = useState(false);
  const [razorpayLoading, setRazorpayLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "info" | "error" | "success";
    text: string;
  } | null>(null);
  const [receipt, setReceipt] = useState<VerifiedReceipt | null>(null);

  const [showUtrForm, setShowUtrForm] = useState(false);
  const [upiRefId, setUpiRefId] = useState("");
  const [upiMethod, setUpiMethod] = useState<"upi_qr" | "bank_transfer">(
    "upi_qr"
  );
  const [utrSubmitting, setUtrSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    fetch(
      `/api/qr?amount=${encodeURIComponent(
        selectedAmount
      )}&purpose=${encodeURIComponent(selectedPurpose)}`,
      { signal: controller.signal }
    )
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data.generatedQrDataUrl) setGeneratedQr(data.generatedQrDataUrl);
        if (data.upiUri) setUpiUri(data.upiUri);
      })
      .catch(() => {});
    return () => {
      active = false;
      controller.abort();
    };
  }, [selectedAmount, selectedPurpose]);

  const activeQrImage = useMemo(() => {
    if (qrMode === "custom" && settings.upiQrImageUrl) {
      return settings.upiQrImageUrl;
    }
    return generatedQr || settings.upiQrImageUrl || "";
  }, [qrMode, settings.upiQrImageUrl, generatedQr]);

  const formattedAmount = useMemo(
    () => Number(selectedAmount || 0).toLocaleString("en-IN"),
    [selectedAmount]
  );

  function validateDonorForm(): string | null {
    if (!selectedAmount || selectedAmount < 1) {
      return "Please select or enter a valid donation amount (minimum ₹1).";
    }
    if (!donorName.trim() || !donorWhatsapp.trim() || !donorEmail.trim()) {
      return "Please fill in your Full Name, WhatsApp Mobile Number, and Email Address in Step 3.";
    }
    return null;
  }

  async function handleRazorpayPayment() {
    const err = validateDonorForm();
    if (err) {
      setFeedback({ type: "error", text: err });
      document.getElementById("donor-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setRazorpayLoading(true);
    setFeedback({
      type: "info",
      text: `Initializing secure Razorpay checkout for ₹${formattedAmount} (${selectedPurpose})...`,
    });

    try {
      const res = await fetch("/api/donations/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: selectedAmount,
          purpose: selectedPurpose,
          donorName,
          donorWhatsapp,
          donorEmail,
          donorPan,
          blessingNote,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Unable to start Razorpay checkout.",
        });
        setRazorpayLoading(false);
        return;
      }

      if (!window.Razorpay) {
        setFeedback({
          type: "error",
          text: "Payment checkout script is still loading. Please try again in a second.",
        });
        setRazorpayLoading(false);
        return;
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || "INR",
        name: settings.siteName,
        description: `${selectedPurpose} (80G Tax-Exempt Seva)`,
        order_id: data.orderId,
        prefill: {
          name: donorName,
          email: donorEmail,
          contact: donorWhatsapp,
        },
        notes: {
          purpose: selectedPurpose,
          pan: donorPan,
        },
        theme: {
          color: "#5e1700",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verifyRes = await fetch("/api/donations/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                donationId: data.donationId,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              setFeedback({
                type: "error",
                text: verifyData.error || "Payment verification failed.",
              });
              return;
            }
            setFeedback({
              type: "success",
              text: `Thank you! Payment verified. Receipt #${verifyData.receiptNumber}`,
            });
            setReceipt({
              receiptNumber: verifyData.receiptNumber,
              paymentId: verifyData.paymentId,
              orderId: verifyData.orderId,
              amount: selectedAmount,
              purpose: selectedPurpose,
              donorName,
              donorEmail,
              donorWhatsapp,
              donorPan,
              method: "razorpay",
              status: "Verified & Paid",
              date: new Date().toLocaleString("en-IN"),
            });
          } catch {
            setFeedback({
              type: "error",
              text: "Payment completed, but verification encountered a network error.",
            });
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        setFeedback({
          type: "error",
          text: "Payment was cancelled or failed. You can retry or pay using the UPI QR Code.",
        });
      });
      rzp.open();
    } catch {
      setFeedback({
        type: "error",
        text: "Failed to connect to payment server.",
      });
    } finally {
      setRazorpayLoading(false);
    }
  }

  async function handleUtrSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateDonorForm();
    if (err) {
      setFeedback({ type: "error", text: err });
      document.getElementById("donor-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setUtrSubmitting(true);
    try {
      const res = await fetch("/api/donations/upi-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: selectedAmount,
          purpose: selectedPurpose,
          donorName,
          donorWhatsapp,
          donorEmail,
          donorPan,
          blessingNote,
          upiReferenceId: upiRefId,
          paymentMethod: upiMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Could not record transaction reference.",
        });
      } else {
        setReceipt({
          receiptNumber: data.referenceAck,
          upiReferenceId: upiRefId,
          amount: selectedAmount,
          purpose: selectedPurpose,
          donorName,
          donorEmail,
          donorWhatsapp,
          donorPan,
          method: upiMethod,
          status: "Submitted (Verification Pending)",
          date: new Date().toLocaleString("en-IN"),
        });
        setUpiRefId("");
        setShowUtrForm(false);
        setFeedback({
          type: "success",
          text: `Recorded! Reference ${data.referenceAck} has been saved for 80G receipt issuance.`,
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Network error submitting UTR." });
    } finally {
      setUtrSubmitting(false);
    }
  }

  function handleCopyUpi() {
    navigator.clipboard?.writeText(settings.upiId).then(() => {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2500);
    });
  }

  function openUpiApp() {
    if (upiUri) {
      window.location.href = upiUri;
    }
    handleCopyUpi();
  }

  const pct = settings.directProgramSpendPercent || 94;

  return (
    <div className="flex flex-col w-full">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      {/* Hero Header */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-14 lg:py-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            <div className="inline-flex items-center gap-space-sm self-start px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                volunteer_activism
              </span>
              <span className="font-label-sm text-label-sm uppercase">
                {donateCfg.heroBadge}
              </span>
            </div>
            <h1 className="font-display-hero text-display-hero text-primary">
              {donateCfg.heroTitle}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {donateCfg.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-2">
              {donateCfg.heroTrustBadges.map((tb, idx) => (
                <div
                  key={`${tb.label}-${idx}`}
                  className={`inline-flex items-center gap-space-xs px-4 py-2 rounded-full shadow-sm ${
                    idx === 0
                      ? "bg-tertiary-fixed text-on-tertiary-fixed"
                      : "bg-surface-container-lowest text-on-surface"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      idx === 1
                        ? "text-primary"
                        : idx === 2
                        ? "text-tertiary"
                        : ""
                    }`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {tb.icon}
                  </span>
                  <span className="font-label-md text-label-md">
                    {tb.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden shadow-xl bg-surface-container-lowest p-2">
              <img
                alt={donateCfg.heroTitle}
                className="w-full h-72 lg:h-80 object-cover rounded-DEFAULT"
                src={donateCfg.heroImageUrl}
              />
              <div className="absolute bottom-5 left-5 right-5 bg-surface/95 backdrop-blur-md rounded-DEFAULT p-4 shadow-md flex items-center justify-between gap-space-md">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-primary uppercase">
                    {donateCfg.heroImpactLabel}
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface">
                    {donateCfg.heroImpactValue}
                  </span>
                </div>
                <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Donation & Payment Workspace */}
      <section className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-space-xl">
            {/* Step 1 */}
            <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-sm flex flex-col gap-space-lg">
              <div className="flex items-center gap-space-md">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
                  1
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    {donateCfg.amountSectionTitle}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {donateCfg.amountSectionSubtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
                {presets.map((preset, idx) => {
                  const isActive =
                    !customAmount && selectedAmount === preset.amount;
                  return (
                    <button
                      key={`${preset.amount}-${idx}`}
                      type="button"
                      onClick={() => {
                        setCustomAmount("");
                        setSelectedAmount(preset.amount);
                      }}
                      className={`relative px-4 py-4 rounded-DEFAULT transition-all flex flex-col items-center justify-center gap-space-xs cursor-pointer ${
                        isActive
                          ? "bg-primary text-on-primary shadow-md"
                          : "bg-surface-container-low text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed"
                      }`}
                    >
                      {preset.popular && (
                        <span className="absolute -top-2.5 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm shadow-sm">
                          Most Popular
                        </span>
                      )}
                      <span className="font-headline-sm text-headline-sm">
                        ₹{preset.amount.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`font-label-sm text-label-sm ${
                          isActive ? "opacity-90" : "text-on-surface-variant"
                        }`}
                      >
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-space-xs">
                <label
                  className="font-label-md text-label-md text-on-surface-variant"
                  htmlFor="custom-amount"
                >
                  Or Enter Custom Amount (₹)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 font-headline-sm text-headline-sm text-primary">
                    ₹
                  </span>
                  <input
                    id="custom-amount"
                    type="number"
                    min="1"
                    placeholder="Enter custom amount e.g. 5000"
                    value={customAmount}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomAmount(val);
                      const parsed = parseInt(val, 10);
                      if (parsed > 0) setSelectedAmount(parsed);
                    }}
                    className="w-full pl-10 pr-4 py-3.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container"
                  />
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-sm flex flex-col gap-space-lg">
              <div className="flex items-center gap-space-md">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
                  2
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    {donateCfg.purposeSectionTitle}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {donateCfg.purposeSectionSubtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
                {purposes.map((p, idx) => {
                  const active = selectedPurpose === p.name;
                  return (
                    <button
                      key={`${p.name}-${idx}`}
                      type="button"
                      onClick={() => setSelectedPurpose(p.name)}
                      className={`p-4 rounded-DEFAULT text-left flex flex-col gap-space-sm transition-all cursor-pointer ${
                        active
                          ? "bg-primary text-on-primary shadow-md"
                          : "bg-surface-container-low text-on-surface hover:bg-primary-fixed hover:text-on-primary-fixed"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[24px] ${
                          active ? "" : "text-primary"
                        }`}
                        style={{
                          fontVariationSettings: active
                            ? "'FILL' 1"
                            : "'FILL' 0",
                        }}
                      >
                        {p.icon}
                      </span>
                      <span className="font-label-lg text-label-lg">
                        {p.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-sm flex flex-col gap-space-lg">
              <div className="flex items-center gap-space-md">
                <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
                  3
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    {donateCfg.donorSectionTitle}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {donateCfg.donorSectionSubtitle}
                  </p>
                </div>
              </div>

              <form
                id="donor-form"
                onSubmit={(e) => e.preventDefault()}
                className="grid grid-cols-1 sm:grid-cols-2 gap-space-md"
              >
                <div className="flex flex-col gap-space-xs sm:col-span-2">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="donor-name"
                  >
                    Full Name *
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    required
                    placeholder="e.g. Rajeshbhai Patel"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container"
                  />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="donor-whatsapp"
                  >
                    WhatsApp Mobile Number *
                  </label>
                  <input
                    id="donor-whatsapp"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={donorWhatsapp}
                    onChange={(e) => setDonorWhatsapp(e.target.value)}
                    className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container"
                  />
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="donor-email"
                  >
                    Email Address *
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    required
                    placeholder="rajesh@example.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container"
                  />
                </div>
                <div className="flex flex-col gap-space-xs sm:col-span-2">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="donor-pan"
                  >
                    PAN Number{" "}
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      (Optional — required for 80G tax deduction)
                    </span>
                  </label>
                  <input
                    id="donor-pan"
                    type="text"
                    placeholder="ABCDE1234F"
                    value={donorPan}
                    onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
                    className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md uppercase placeholder:text-outline focus:outline-none focus:bg-surface-container"
                  />
                </div>
                <div className="flex flex-col gap-space-xs sm:col-span-2">
                  <label
                    className="font-label-md text-label-md text-on-surface"
                    htmlFor="donor-note"
                  >
                    Blessing Note{" "}
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="donor-note"
                    rows={2}
                    placeholder="In memory of / On the auspicious occasion of..."
                    value={blessingNote}
                    onChange={(e) => setBlessingNote(e.target.value)}
                    className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container resize-none"
                  />
                </div>
              </form>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-28">
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-xl">
              <div className="h-1.5 w-full bg-secondary-container" />
              <div className="p-5 sm:p-6 lg:p-8 flex flex-col gap-space-lg">
                <div className="flex flex-wrap items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-sm">
                    <span
                      className="material-symbols-outlined text-primary text-[24px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      lock
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      {donateCfg.razorpayTitle}
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                    Razorpay
                  </span>
                </div>

                <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Selected Seva
                    </span>
                    <span className="font-label-lg text-label-lg text-on-surface truncate">
                      {selectedPurpose}
                    </span>
                  </div>
                  <span className="font-headline-md text-headline-md text-primary shrink-0">
                    ₹{formattedAmount}
                  </span>
                </div>

                <div className="flex flex-wrap gap-space-sm">
                  {["UPI", "Credit / Debit Cards", "NetBanking", "Wallets"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <button
                  type="button"
                  disabled={razorpayLoading}
                  onClick={handleRazorpayPayment}
                  className="w-full py-4 px-6 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-space-sm disabled:opacity-60 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    verified_user
                  </span>
                  <span>
                    {razorpayLoading
                      ? "Connecting to Razorpay..."
                      : `Pay ₹${formattedAmount} via Razorpay`}
                  </span>
                </button>

                {feedback && (
                  <p
                    className={`font-body-sm text-body-sm p-3 rounded-DEFAULT text-center ${
                      feedback.type === "error"
                        ? "text-on-error-container bg-error-container"
                        : feedback.type === "success"
                        ? "text-on-tertiary-fixed bg-tertiary-fixed/70"
                        : "text-tertiary bg-tertiary-fixed/50"
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}
              </div>
            </div>

            {/* UPI QR Code */}
            <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    {donateCfg.qrSectionTitle}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {donateCfg.qrSectionSubtitle} ₹{formattedAmount}
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary text-[22px]">
                  qr_code_scanner
                </span>
              </div>

              {settings.upiQrImageUrl && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setQrMode("custom")}
                    className={`flex-1 py-1.5 px-3 rounded-full font-label-sm cursor-pointer transition-colors ${
                      qrMode === "custom"
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface-variant"
                    }`}
                  >
                    Official Trust QR
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrMode("dynamic")}
                    className={`flex-1 py-1.5 px-3 rounded-full font-label-sm cursor-pointer transition-colors ${
                      qrMode === "dynamic"
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface-variant"
                    }`}
                  >
                    ₹{formattedAmount} Amount QR
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-space-lg">
                <button
                  type="button"
                  onClick={() => setQrZoomed(true)}
                  title="Click to enlarge Payment QR Code"
                  className="w-40 h-40 rounded-DEFAULT bg-surface-container-low p-2 shrink-0 shadow-sm hover:shadow-md transition-all cursor-pointer relative group"
                >
                  {activeQrImage ? (
                    <img
                      alt="Official Ashram UPI Payment QR Code"
                      className="w-full h-full object-contain rounded-DEFAULT bg-white"
                      src={activeQrImage}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-on-surface-variant font-label-sm">
                      Loading QR...
                    </div>
                  )}
                  <span className="absolute bottom-2 right-2 bg-surface/90 text-primary rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-[16px]">
                      zoom_in
                    </span>
                  </span>
                </button>

                <div className="flex flex-col gap-space-sm w-full min-w-0">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Official Ashram UPI ID
                  </span>
                  <div className="flex items-center justify-between gap-space-sm p-3 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-md text-label-md text-on-surface truncate">
                      {settings.upiId}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm hover:bg-primary-container transition-colors shrink-0 cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                  {copyFeedback && (
                    <span className="font-label-sm text-label-sm text-tertiary">
                      UPI ID copied to clipboard!
                    </span>
                  )}

                  <div className="grid grid-cols-3 gap-space-sm pt-1">
                    {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={openUpiApp}
                        className="py-2 px-2 rounded-DEFAULT bg-surface-container-low hover:bg-primary-fixed text-on-surface font-label-sm text-label-sm transition-colors text-center cursor-pointer"
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-outline-variant/30 pt-3">
                <button
                  type="button"
                  onClick={() => setShowUtrForm((v) => !v)}
                  className="text-primary font-label-md text-label-md hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    receipt_long
                  </span>
                  <span>
                    {showUtrForm
                      ? "Hide UPI / Bank Receipt Form"
                      : "Paid via QR / Bank? Submit UTR for 80G Receipt"}
                  </span>
                </button>

                {showUtrForm && (
                  <form
                    onSubmit={handleUtrSubmit}
                    className="mt-3 flex flex-col gap-3 bg-surface-container-low p-4 rounded-DEFAULT"
                  >
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setUpiMethod("upi_qr")}
                        className={`flex-1 py-1.5 rounded-full font-label-sm cursor-pointer ${
                          upiMethod === "upi_qr"
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-lowest text-on-surface-variant"
                        }`}
                      >
                        UPI QR Paid
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiMethod("bank_transfer")}
                        className={`flex-1 py-1.5 rounded-full font-label-sm cursor-pointer ${
                          upiMethod === "bank_transfer"
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-lowest text-on-surface-variant"
                        }`}
                      >
                        NEFT / RTGS Paid
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Enter 12-digit UTR / UPI Transaction Ref ID *"
                      value={upiRefId}
                      onChange={(e) => setUpiRefId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-on-surface font-body-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={utrSubmitting}
                      className="w-full py-2.5 rounded-full bg-tertiary text-on-tertiary font-label-md hover:bg-tertiary-container transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {utrSubmitting
                        ? "Recording..."
                        : `Submit ₹${formattedAmount} Reference`}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Bank Details */}
            <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  account_balance
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {donateCfg.bankSectionTitle}
                </h3>
              </div>
              <div className="flex flex-col rounded-DEFAULT overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-low">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Account Name
                  </span>
                  <span className="font-label-md text-label-md text-on-surface text-right">
                    {settings.bankAccountName}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-lowest">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Account Number
                  </span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {settings.bankAccountNumber}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-low">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    IFSC Code
                  </span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {settings.bankIfsc}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 bg-surface-container-lowest">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Bank &amp; Branch
                  </span>
                  <span className="font-label-md text-label-md text-on-surface text-right">
                    {settings.bankBranch}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audited Trust Section */}
      <section className="w-full bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-space-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
            <div className="flex flex-col gap-space-sm max-w-2xl">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                {donateCfg.auditSectionLabel}
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                {donateCfg.auditSectionTitle}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {donateCfg.auditSectionDescription}
              </p>
            </div>
            <div className="flex items-center gap-space-md bg-surface-container-lowest px-5 py-4 rounded-lg shadow-sm self-start lg:self-auto">
              <svg
                className="w-14 h-14 text-primary shrink-0"
                viewBox="0 0 36 36"
              >
                <path
                  className="text-surface-container-high"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <path
                  className="text-tertiary"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray={`${pct}, 100`}
                  strokeLinecap="round"
                  strokeWidth="3.5"
                />
              </svg>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  {pct}% Direct Seva
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Audited {settings.auditFiscalYear}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {donateCfg.auditCards.map((card, idx) => (
              <div
                key={`${card.title}-${idx}`}
                className="bg-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-space-sm"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    AUDIT_CARD_COLORS[idx % AUDIT_CARD_COLORS.length]
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {card.icon}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {card.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enlarged QR Code Modal */}
      {qrZoomed && activeQrImage && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQrZoomed(false);
          }}
        >
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 max-w-sm w-full shadow-2xl flex flex-col items-center gap-4 relative">
            <button
              type="button"
              onClick={() => setQrZoomed(false)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            <span className="font-label-sm uppercase text-secondary">
              Scan with GPay / PhonePe / Paytm
            </span>
            <h3 className="font-headline-sm text-primary text-center">
              {settings.upiPayeeName}
            </h3>
            <div className="w-64 h-64 bg-white p-3 rounded-lg shadow-inner border border-outline-variant/40">
              <img
                alt="Enlarged UPI QR Code"
                src={activeQrImage}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="font-label-md text-on-surface">
              UPI ID: <span className="text-primary">{settings.upiId}</span>
            </p>
            <a
              href={activeQrImage}
              download="niradhar-ashram-upi-qr.png"
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md hover:bg-primary-container transition-colors"
            >
              Download QR Code
            </a>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {receipt && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReceipt(null);
          }}
        >
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface cursor-pointer print:hidden"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">
                  verified
                </span>
              </div>
              <div>
                <span className="font-label-sm uppercase text-tertiary">
                  {receipt.status}
                </span>
                <h3 className="font-headline-md text-primary">
                  80G Donation Acknowledgment
                </h3>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-DEFAULT p-4 space-y-2 text-sm mb-5">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Receipt No:</span>
                <span className="font-bold text-primary">
                  {receipt.receiptNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Donor Name:</span>
                <span className="font-semibold">{receipt.donorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Amount:</span>
                <span className="font-bold text-primary">
                  ₹{receipt.amount.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Purpose:</span>
                <span>{receipt.purpose}</span>
              </div>
              {receipt.paymentId && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Payment ID:</span>
                  <span className="font-mono text-xs">{receipt.paymentId}</span>
                </div>
              )}
              {receipt.upiReferenceId && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">UTR Ref:</span>
                  <span className="font-mono text-xs">
                    {receipt.upiReferenceId}
                  </span>
                </div>
              )}
              {receipt.donorPan && (
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Donor PAN:</span>
                  <span>{receipt.donorPan}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Trust 80G Reg:</span>
                <span>{settings.trust80GNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Date:</span>
                <span>{receipt.date}</span>
              </div>
            </div>

            <div className="flex gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-full bg-primary text-on-primary font-label-md hover:bg-primary-container transition-colors cursor-pointer"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-label-md cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
