"use client";

import Link from "next/link";
import { useState } from "react";
import type { IProgram } from "@/models/Program";
import type { ISiteSettings } from "@/models/SiteSettings";

const FILTERS = [
  { key: "all", label: "All Seva" },
  { key: "food", label: "Food" },
  { key: "shelter", label: "Shelter" },
  { key: "rescue", label: "Rescue" },
  { key: "medical", label: "Medical" },
  { key: "essentials", label: "Essentials" },
] as const;

const PILL_ICONS = ["receipt_long", "account_balance", "workspace_premium"];

export function ProgramsClient({
  programs,
  settings,
}: {
  programs: IProgram[];
  settings: ISiteSettings;
}) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const filtered =
    activeFilter === "all"
      ? programs
      : programs.filter((p) => p.category === activeFilter);

  const tel1 = settings.helpline1.replace(/\s+/g, "");
  const tel2 = settings.helpline2.replace(/\s+/g, "");
  const pct = settings.directProgramSpendPercent || 92;
  const circumference = 163.36;
  const dashOffset = circumference - (circumference * pct) / 100;

  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full bg-surface-container-low pt-16 pb-14 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-xl">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-space-sm px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed mb-space-md">
                <span
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider">
                  {settings.programsContent.heroBadge}
                </span>
              </div>
              <h1 className="font-display-hero text-display-hero text-on-surface mb-space-md">
                {settings.programsContent.heroTitle}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {settings.programsContent.heroSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-space-lg bg-surface-container-lowest px-6 py-4 rounded-2xl shadow-sm shrink-0 self-start lg:self-auto">
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md text-primary">
                  {programs.length}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Active Programs
                </span>
              </div>
              <div className="w-px h-10 bg-outline-variant/40" />
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md text-tertiary">
                  100%
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Audited Seva
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-space-sm mt-10">
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-6 py-2.5 rounded-full font-label-lg text-label-lg shadow-sm transition-all cursor-pointer ${
                    active
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filtered.map((program) => (
              <article
                key={program._id || program.slug}
                className="group flex flex-col bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={program.imageUrl}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed shadow-sm">
                    <span
                      className="material-symbols-outlined text-[14px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="font-label-sm text-label-sm uppercase">
                      {program.badge}
                    </span>
                  </div>
                  <span className="absolute bottom-4 left-4 font-label-sm text-label-sm uppercase tracking-widest text-on-primary bg-primary/90 px-3 py-1 rounded-full">
                    {program.tag}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mb-space-sm">
                    {program.title}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-lg flex-1">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between bg-surface-container-low px-4 py-3 rounded-xl mb-space-md">
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Suggested Seva
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary">
                      ₹{program.suggestedAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <Link
                    href={`/donate?amount=${program.suggestedAmount}&purpose=${encodeURIComponent(
                      program.title
                    )}`}
                    className="w-full py-3 px-6 rounded-full bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-label-lg text-label-lg text-center transition-all shadow-sm flex items-center justify-center gap-space-sm"
                  >
                    <span>Support This Program</span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="relative bg-primary-container text-on-primary rounded-xl p-6 sm:p-10 lg:p-14 shadow-xl overflow-hidden">
            <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-on-primary-container/10 blur-2xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center relative z-10">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs self-start px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified_user
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">
                    {settings.programsContent.trustBannerBadge}
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-primary">
                  {settings.programsContent.trustBannerTitle}
                </h2>
                <p className="font-body-md text-body-md text-on-primary/90 max-w-2xl">
                  {settings.programsContent.trustBannerDescription}
                </p>
                <div className="flex flex-wrap items-center gap-space-sm pt-2">
                  {settings.programsContent.trustPills.map((pill, idx) => (
                    <span
                      key={`${pill}-${idx}`}
                      className="inline-flex items-center gap-space-xs px-4 py-2 rounded-full bg-surface-container-lowest/15 text-on-primary font-label-md text-label-md"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {PILL_ICONS[idx % PILL_ICONS.length]}
                      </span>
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-space-md bg-surface-container-lowest text-on-surface p-6 rounded-2xl shadow-md">
                <div className="flex items-center gap-space-md">
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg
                      className="w-16 h-16 -rotate-90 text-primary"
                      viewBox="0 0 64 64"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        fill="none"
                        r="26"
                        stroke="currentColor"
                        strokeOpacity="0.15"
                        strokeWidth="6"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        fill="none"
                        r="26"
                        stroke="currentColor"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="round"
                        strokeWidth="6"
                      />
                    </svg>
                    <span className="absolute font-label-md text-label-md text-primary">
                      {pct}%
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Direct Program Spend
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      {pct}% goes directly to food, shelter &amp; medical seva.
                    </span>
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-space-xs">
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                    {settings.helplineCardTitle} ({settings.helplineRegionLabel})
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-space-sm sm:gap-space-md">
                    <a
                      className="inline-flex items-center gap-space-xs font-headline-sm text-headline-sm text-on-surface hover:text-primary transition-colors"
                      href={`tel:${tel1}`}
                    >
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        call
                      </span>
                      {settings.helpline1}
                    </a>
                    <a
                      className="inline-flex items-center gap-space-xs font-headline-sm text-headline-sm text-on-surface hover:text-primary transition-colors"
                      href={`tel:${tel2}`}
                    >
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        call
                      </span>
                      {settings.helpline2}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
