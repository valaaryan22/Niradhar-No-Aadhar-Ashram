import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImpactCounters, QuickDonateBox } from "@/components/HomeInteractive";
import { RescueInquiryModalTrigger } from "@/components/RescueInquiryModal";
import {
  getGalleryData,
  getProgramsData,
  getSiteSettingsData,
  getTestimonialsData,
} from "@/lib/data";

export const dynamic = "force-dynamic";

function badgeColors(variant: "primary" | "tertiary" | "secondary") {
  if (variant === "tertiary") {
    return "bg-tertiary-fixed text-on-tertiary-fixed-variant";
  }
  if (variant === "secondary") {
    return "bg-secondary-fixed text-on-secondary-fixed-variant";
  }
  return "bg-primary-fixed text-on-primary-fixed-variant";
}

function avatarColors(variant: "primary" | "tertiary" | "secondary") {
  if (variant === "tertiary") {
    return "bg-tertiary-fixed text-on-tertiary-fixed";
  }
  if (variant === "secondary") {
    return "bg-secondary-fixed text-on-secondary-fixed";
  }
  return "bg-primary-fixed text-primary";
}

export default async function HomePage() {
  const [settings, featuredPrograms, featuredGallery, testimonials] =
    await Promise.all([
      getSiteSettingsData(),
      getProgramsData({ featuredOnly: true }),
      getGalleryData({ featuredOnly: true }),
      getTestimonialsData(),
    ]);

  const home = settings.homeContent;
  const tel1 = settings.helpline1.replace(/\s+/g, "");
  const tel2 = settings.helpline2.replace(/\s+/g, "");

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">
          {/* 1. Full-Width Hero Section */}
          <section className="relative w-full -mt-16 sm:-mt-20 min-h-[620px] sm:min-h-[680px] flex items-end pb-12 sm:pb-16 pt-28 sm:pt-36 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-1000"
              style={{ backgroundImage: `url('${home.heroImageUrl}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface via-on-surface/70 to-on-surface/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent" />
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
                <div className="lg:col-span-8 flex flex-col gap-space-md">
                  <div className="inline-flex items-center gap-space-sm self-start px-4 py-1.5 rounded-full bg-surface/90 backdrop-blur-md shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      {home.heroBadge}
                    </span>
                  </div>
                  <h1 className="font-display-hero text-display-hero text-on-primary drop-shadow-sm">
                    {home.heroTitle}
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl">
                    {home.heroSubtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-2">
                    <Link
                      href="/donate"
                      className="px-8 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-all shadow-lg hover:-translate-y-0.5 inline-flex items-center gap-space-sm"
                    >
                      <span
                        className="material-symbols-outlined text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        volunteer_activism
                      </span>
                      <span>{home.heroPrimaryCta}</span>
                    </Link>
                    <Link
                      href="/programs"
                      className="px-8 py-3.5 rounded-full bg-surface/95 text-primary font-label-lg text-label-lg hover:bg-surface-container-lowest transition-all shadow-md hover:-translate-y-0.5 inline-flex items-center gap-space-sm"
                    >
                      <span>{home.heroSecondaryCta}</span>
                      <span className="material-symbols-outlined text-[20px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>

                {/* 24/7 Rescue Helpline Banner */}
                <div className="lg:col-span-4">
                  <div className="rounded-lg bg-surface-container-lowest/95 backdrop-blur-md p-6 shadow-xl flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                        <span
                          className="material-symbols-outlined text-[16px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          emergency
                        </span>
                        <span className="font-label-sm text-label-sm uppercase">
                          {settings.helplineCardTitle}
                        </span>
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {settings.helplineRegionLabel}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {settings.helplineCardDescription}
                    </p>
                    <div className="flex flex-col gap-1 pt-1">
                      <a
                        className="font-headline-sm text-headline-sm text-primary hover:text-primary-container transition-colors flex items-center gap-space-sm"
                        href={`tel:${tel1}`}
                      >
                        <span className="material-symbols-outlined text-[20px] text-secondary">
                          call
                        </span>
                        <span>{settings.helpline1}</span>
                      </a>
                      <a
                        className="font-headline-sm text-headline-sm text-primary hover:text-primary-container transition-colors flex items-center gap-space-sm"
                        href={`tel:${tel2}`}
                      >
                        <span className="material-symbols-outlined text-[20px] text-secondary">
                          call
                        </span>
                        <span>{settings.helpline2}</span>
                      </a>
                    </div>
                    <div className="pt-2">
                      <RescueInquiryModalTrigger
                        buttonLabel="Report a Person Online"
                        defaultType="rescue"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. About Our Ashram */}
          <section className="w-full py-16 sm:py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
                <div className="lg:col-span-6 relative">
                  <div className="rounded-xl overflow-hidden shadow-xl bg-surface-container">
                    <img
                      alt={home.aboutTitle}
                      className="w-full h-[320px] sm:h-[460px] object-cover"
                      src={home.aboutImageUrl}
                    />
                  </div>
                  <div className="relative -mt-10 sm:-mt-12 mx-3 sm:mx-6 lg:mx-8 rounded-lg bg-primary-container text-on-primary-container p-4 sm:p-6 shadow-xl">
                    <div className="flex items-start gap-space-md">
                      <span className="material-symbols-outlined text-[28px] shrink-0 mt-1">
                        format_quote
                      </span>
                      <div className="flex flex-col gap-1">
                        <p className="font-headline-md text-headline-md text-on-primary">
                          {home.gujaratiQuote}
                        </p>
                        <span className="font-body-sm text-body-sm text-on-primary-container">
                          {home.gujaratiQuoteTranslation}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-space-lg lg:pl-8">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                      {home.aboutSectionLabel}
                    </span>
                    <span className="w-12 h-0.5 bg-secondary-container rounded-full" />
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {home.aboutTitle}
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    {home.aboutParagraph1}
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {home.aboutParagraph2}
                  </p>
                  <div className="grid grid-cols-2 gap-gutter pt-2">
                    <div className="p-4 rounded-lg bg-surface-container-low">
                      <span className="font-headline-md text-headline-md text-primary block">
                        {home.aboutStat1Value}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {home.aboutStat1Label}
                      </span>
                    </div>
                    <div className="p-4 rounded-lg bg-surface-container-low">
                      <span className="font-headline-md text-headline-md text-primary block">
                        {home.aboutStat2Value}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {home.aboutStat2Label}
                      </span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-space-sm px-7 py-3 rounded-full bg-surface-container text-primary font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-all shadow-sm"
                    >
                      <span>{home.aboutReadMoreLabel}</span>
                      <span className="material-symbols-outlined text-[18px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Our Mission */}
          <section className="w-full py-20 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-12">
                <div className="flex flex-col gap-space-sm max-w-2xl">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                    {home.missionSectionLabel}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {home.missionSectionTitle}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                  {home.missionSectionSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {home.missionPillars.map((pillar, idx) => (
                  <div
                    key={`${pillar.title}-${idx}`}
                    className="p-6 rounded-lg bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col gap-space-md"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${badgeColors(
                        pillar.colorVariant
                      )}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {pillar.icon}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Our Programs */}
          <section className="w-full py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-12">
                <div className="flex flex-col gap-space-sm max-w-2xl">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                    {home.programsSectionLabel}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {home.programsSectionTitle}
                  </h2>
                </div>
                <Link
                  href="/programs"
                  className="font-label-lg text-label-lg text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>{home.programsViewAllLabel}</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
                {featuredPrograms.slice(0, 3).map((program) => (
                  <article
                    key={program.slug}
                    className="rounded-lg bg-surface-container-lowest shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col"
                  >
                    <div className="h-56 w-full overflow-hidden relative">
                      <img
                        alt={program.title}
                        className="w-full h-full object-cover"
                        src={program.imageUrl}
                      />
                      <span
                        className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label-sm text-label-sm ${
                          program.category === "rescue"
                            ? "bg-tertiary-fixed text-on-tertiary-fixed"
                            : "bg-surface/90 backdrop-blur-sm text-primary"
                        }`}
                      >
                        {program.badge}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col gap-space-sm flex-1 justify-between">
                      <div className="flex flex-col gap-space-sm">
                        <h3 className="font-headline-md text-headline-md text-on-surface">
                          {program.title}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          {program.description}
                        </p>
                      </div>
                      <Link
                        href={`/donate?amount=${program.suggestedAmount}&purpose=${encodeURIComponent(
                          program.title
                        )}`}
                        className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-primary-container pt-4"
                      >
                        <span>
                          {program.homeActionLabel || "Support This Program"}
                        </span>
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

          {/* 5. Our Impact */}
          <ImpactCounters stats={home.impactStats} />

          {/* 6. Photo Gallery Strip */}
          <section className="w-full py-24 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-10">
                <div className="flex flex-col gap-space-sm">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                    {home.gallerySectionLabel}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    {home.gallerySectionTitle}
                  </h2>
                </div>
                <a
                  className="inline-flex items-center gap-space-sm px-5 py-2.5 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:shadow-md transition-all self-start"
                  href={settings.instagramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    photo_camera
                  </span>
                  <span>@{settings.instagramHandle}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
                {featuredGallery.slice(0, 4).map((item) => (
                  <Link
                    key={item._id || item.title}
                    href="/gallery"
                    className="group rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all aspect-[4/5] relative"
                  >
                    <img
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={item.imageUrl}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="font-label-md text-label-md text-on-primary">
                        {item.homeLabel || item.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Donation CTA Banner */}
          <QuickDonateBox
            badge={home.donationCtaBadge}
            title={home.donationCtaTitle}
            tiers={home.donationQuickTiers}
          />

          {/* 8. Testimonials */}
          <section className="w-full py-20 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col gap-space-sm mb-12 max-w-2xl">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  {home.testimonialsSectionLabel}
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  {home.testimonialsSectionTitle}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                {testimonials.map((t) => (
                  <div
                    key={t._id || t.name}
                    className="p-8 rounded-lg bg-surface-container-lowest shadow-sm flex flex-col justify-between gap-space-md"
                  >
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {t.quote}
                    </p>
                    <div className="flex items-center gap-space-sm pt-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-label-lg text-label-lg ${avatarColors(
                          t.colorVariant
                        )}`}
                      >
                        {t.initial}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          {t.name}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {t.subtitle}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
