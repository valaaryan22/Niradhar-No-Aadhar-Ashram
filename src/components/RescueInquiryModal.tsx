"use client";

import { useState } from "react";

export function RescueInquiryModalTrigger({
  buttonLabel = "Report Rescue / Volunteer",
  defaultType = "rescue",
  buttonClassName,
}: {
  buttonLabel?: string;
  defaultType?: "rescue" | "volunteer" | "general";
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"rescue" | "volunteer" | "general">(
    defaultType
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, name, phone, email, location, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ ok: false, text: data.error || "Could not submit." });
      } else {
        setFeedback({
          ok: true,
          text: "Received! Our Seva & Rescue team has logged your request.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setLocation("");
        setMessage("");
      }
    } catch {
      setFeedback({
        ok: false,
        text: "Network error. Please call our 24/7 Helpline directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          buttonClassName ||
          "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
        }
      >
        <span className="material-symbols-outlined text-[16px]">emergency</span>
        <span>{buttonLabel}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-surface-container-lowest rounded-lg max-w-lg w-full p-6 lg:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <h3 className="font-headline-md text-headline-md text-primary mb-1">
              24/7 Rescue &amp; Seva Desk
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-5">
              Report a homeless or distressed person, volunteer, or send an
              inquiry. All submissions are captured for immediate team follow-up.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2">
                {(["rescue", "volunteer", "general"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`py-2 px-3 rounded-full font-label-sm uppercase transition-colors cursor-pointer ${
                      type === t
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface-variant"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  required
                  placeholder="Mobile / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <input
                type="text"
                placeholder="City / Highway Location (for rescue)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <textarea
                rows={3}
                required
                placeholder="Details (person condition, landmark, or how you wish to help) *"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />

              {feedback && (
                <p
                  className={`p-3 rounded-DEFAULT font-body-sm ${
                    feedback.ok
                      ? "bg-tertiary-fixed/60 text-on-tertiary-fixed"
                      : "bg-error-container text-on-error-container"
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-full bg-primary text-on-primary font-label-lg hover:bg-primary-container transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Sending..." : "Submit Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
