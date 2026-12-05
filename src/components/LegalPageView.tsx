import Link from "next/link";
import type { ISiteSettings } from "@/models/SiteSettings";

export function LegalPageView({
  settings,
  doc,
  alternateHref,
  alternateLabel,
}: {
  settings: ISiteSettings;
  doc: ISiteSettings["termsContent"];
  alternateHref: string;
  alternateLabel: string;
}) {
  const tel1 = settings.helpline1.replace(/\s+/g, "");

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-14 lg:py-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-12 flex flex-col gap-space-md">
          <div className="inline-flex items-center gap-space-xs self-start px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
            <span
              className="material-symbols-outlined text-[16px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              gavel
            </span>
            <span className="font-label-sm text-label-sm uppercase">
              {doc.badge}
            </span>
          </div>
          <h1 className="font-display-hero text-display-hero text-primary">
            {doc.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {doc.intro}
          </p>
          <div className="flex flex-wrap items-center gap-space-md pt-2">
            <span className="px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm uppercase shadow-sm">
              Last Updated: {doc.lastUpdated}
            </span>
            <Link
              href={alternateHref}
              className="font-label-md text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Read {alternateLabel}</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="w-full py-14 lg:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col gap-space-lg">
          {doc.sections.map((sec, idx) => (
            <article
              key={`${sec.heading}-${idx}`}
              className="p-6 lg:p-8 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm"
            >
              <h2 className="font-headline-md text-headline-md text-primary">
                {sec.heading}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant whitespace-pre-line">
                {sec.body}
              </p>
            </article>
          ))}

          {/* Contact & Trust Footer Card */}
          <div className="mt-4 p-8 rounded-xl bg-primary-container text-on-primary shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
            <div className="flex flex-col gap-1">
              <span className="font-label-sm uppercase text-on-primary-container">
                {settings.siteName}
              </span>
              <h3 className="font-headline-sm text-on-primary">
                Questions about our policies or 80G receipts?
              </h3>
              <p className="font-body-sm text-primary-fixed">
                {settings.address} • 80G Reg: {settings.trust80GNo}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${tel1}`}
                className="px-5 py-2.5 rounded-full bg-surface-container-lowest text-primary font-label-md hover:bg-secondary-fixed transition-colors inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">
                  call
                </span>
                <span>{settings.helpline1}</span>
              </a>
              <Link
                href="/donate"
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md hover:bg-tertiary-container transition-colors"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
