import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RescueInquiryModalTrigger } from "@/components/RescueInquiryModal";
import { getSiteSettingsData, getTeamMembersData } from "@/lib/data";

export const dynamic = "force-dynamic";

function pillColor(variant?: "primary" | "secondary" | "tertiary") {
  if (variant === "secondary") {
    return "bg-secondary-fixed text-on-secondary-fixed";
  }
  if (variant === "tertiary") {
    return "bg-tertiary-fixed text-on-tertiary-fixed";
  }
  return "bg-primary-fixed text-on-primary-fixed";
}

export default async function AboutPage() {
  const [settings, teamMembers] = await Promise.all([
    getSiteSettingsData(),
    getTeamMembersData(),
  ]);
  const about = settings.aboutContent;

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full">
          {/* 1. Hero Header */}
          <section className="relative w-full -mt-16 sm:-mt-20 pt-28 sm:pt-36 pb-16 sm:pb-24 bg-surface-container-low overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-fixed/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary-fixed/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
                <div className="lg:col-span-7 flex flex-col gap-space-lg">
                  <div className="inline-flex items-center gap-space-sm self-start px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      location_on
                    </span>
                    <span className="font-label-sm text-label-sm uppercase">
                      {about.heroBadge}
                    </span>
                  </div>
                  <h1 className="font-display-hero text-display-hero text-primary">
                    {about.heroTitle}
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                    {about.heroSubtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-space-md pt-2">
                    <a
                      className="px-7 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all"
                      href="#our-story"
                    >
                      {about.heroPrimaryCta}
                    </a>
                    <Link
                      className="px-7 py-3.5 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:bg-secondary-fixed transition-all"
                      href="/programs"
                    >
                      {about.heroSecondaryCta}
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:gap-space-md pt-4 sm:pt-6 max-w-lg">
                    {about.heroStats.map((stat, i) => (
                      <div key={`${stat.label}-${i}`} className="flex flex-col">
                        <span className="font-headline-md text-headline-md text-primary">
                          {stat.value}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-xl overflow-hidden shadow-xl bg-surface-container-lowest p-2 sm:p-3">
                    <img
                      alt={about.heroTitle}
                      className="w-full h-[320px] sm:h-[440px] object-cover rounded-lg"
                      src={about.heroImageUrl}
                    />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-surface/90 backdrop-blur-md p-3 sm:p-4 rounded-lg shadow-md flex items-center justify-between gap-space-sm">
                      <div className="flex flex-col min-w-0">
                        <span className="font-label-sm text-label-sm text-secondary uppercase">
                          {about.heroCardLabel}
                        </span>
                        <span className="font-headline-sm text-headline-sm text-on-surface truncate">
                          {about.heroCardTitle}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          volunteer_activism
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Our Story & Timeline Milestones */}
          <section className="w-full py-24 bg-surface" id="our-story">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-5 flex flex-col gap-space-lg">
                  <div className="flex flex-col gap-space-sm">
                    <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                      {about.storySectionLabel}
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-primary">
                      {about.storyTitle}
                    </h2>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {about.storyDescription}
                  </p>
                  <div className="rounded-xl overflow-hidden shadow-md bg-surface-container-lowest p-2">
                    <img
                      alt={about.storyTitle}
                      className="w-full h-72 object-cover rounded-lg"
                      src={about.storyImageUrl}
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-sm bg-surface-container-low p-4 flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md text-primary">
                        {about.campusMapTitle}
                      </span>
                      <span className="font-label-sm text-label-sm text-tertiary uppercase">
                        {about.campusMapRegion}
                      </span>
                    </div>
                    <div
                      className="w-full h-44 bg-cover bg-center rounded-lg"
                      style={{
                        backgroundImage: `url('${about.campusMapImageUrl}')`,
                      }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-space-md lg:pl-8">
                  {about.milestones.map((m, idx) =>
                    m.highlight ? (
                      <div
                        key={`${m.title}-${idx}`}
                        className="p-5 sm:p-8 rounded-xl bg-primary-container text-on-primary shadow-md flex flex-col sm:flex-row gap-4 sm:gap-space-lg items-start"
                      >
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shrink-0">
                          <span className="font-label-md text-label-md uppercase font-bold">
                            {m.year}
                          </span>
                        </div>
                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-sm text-label-sm text-on-primary-container uppercase">
                            {m.badge}
                          </span>
                          <h3 className="font-headline-md text-headline-md text-on-primary">
                            {m.title}
                          </h3>
                          <p className="font-body-md text-body-md text-primary-fixed">
                            {m.description}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={`${m.title}-${idx}`}
                        className="p-5 sm:p-8 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 sm:gap-space-lg items-start"
                      >
                        <div
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 ${pillColor(
                            m.colorVariant
                          )}`}
                        >
                          <span className="font-headline-sm text-headline-sm">
                            {m.year}
                          </span>
                        </div>
                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-sm text-label-sm text-secondary uppercase">
                            {m.badge}
                          </span>
                          <h3 className="font-headline-md text-headline-md text-on-surface">
                            {m.title}
                          </h3>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            {m.description}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Mission & Vision */}
          <section className="w-full py-20 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 gap-space-sm">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  {about.purposeSectionLabel}
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  {about.purposeSectionTitle}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="p-10 rounded-xl bg-surface-container-lowest shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      favorite
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary">
                    {about.missionTitle}
                  </h3>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    {about.missionDescription}
                  </p>
                  <div className="pt-4 flex items-center gap-space-sm text-primary font-label-md text-label-md">
                    <span className="material-symbols-outlined text-[18px]">
                      check_circle
                    </span>
                    <span>{about.missionBullet}</span>
                  </div>
                </div>

                <div className="p-10 rounded-xl bg-tertiary-container text-on-tertiary shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      visibility
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-tertiary">
                    {about.visionTitle}
                  </h3>
                  <p className="font-body-lg text-body-lg text-tertiary-fixed">
                    {about.visionDescription}
                  </p>
                  <div className="pt-4 flex items-center gap-space-sm text-on-tertiary-container font-label-md text-label-md">
                    <span className="material-symbols-outlined text-[18px]">
                      check_circle
                    </span>
                    <span>{about.visionBullet}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Core Values */}
          <section className="w-full py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-12">
                <div className="flex flex-col gap-space-sm">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                    {about.valuesSectionLabel}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    {about.valuesSectionTitle}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {about.valuesSectionSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter">
                {about.coreValues.map((val, idx) => (
                  <div
                    key={`${val.title}-${idx}`}
                    className="p-6 rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all flex flex-col gap-space-md"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${pillColor(
                        val.colorVariant
                      )}`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {val.icon}
                      </span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <span className="font-label-sm text-label-sm text-secondary uppercase">
                        {val.gujaratiTerm}
                      </span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {val.title}
                      </h3>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Leadership & Care Team */}
          <section className="w-full py-24 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14 gap-space-sm">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                  {about.teamSectionLabel}
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  {about.teamSectionTitle}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {about.teamSectionSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
                {teamMembers.map((member) => (
                  <div
                    key={member._id || member.name}
                    className="rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
                  >
                    <img
                      alt={member.name}
                      className="w-full h-64 object-cover"
                      src={member.imageUrl}
                    />
                    <div className="p-6 flex flex-col gap-space-xs">
                      <span className="font-label-sm text-label-sm text-secondary uppercase">
                        {member.role}
                      </span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        {member.name}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Legal Governance & Trust Badges */}
          <section className="w-full py-20 bg-surface">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="p-10 lg:p-12 rounded-xl bg-surface-container-lowest shadow-md flex flex-col gap-space-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-sm text-label-sm text-tertiary uppercase tracking-widest">
                      {about.governanceSectionLabel}
                    </span>
                    <h2 className="font-headline-md text-headline-md text-primary">
                      {about.governanceSectionTitle}
                    </h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
                    {about.governanceDescription}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                  {about.governanceBadges.map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="p-5 rounded-lg bg-tertiary-fixed/40 flex items-center gap-space-md"
                    >
                      <div className="w-11 h-11 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span
                          className="material-symbols-outlined text-[22px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {item.icon}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          {item.title}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. Support Our Mission CTA Banner */}
          <section className="w-full py-16 sm:py-20 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="p-6 sm:p-10 lg:p-16 rounded-xl bg-primary-container text-on-primary shadow-xl flex flex-col lg:flex-row items-center justify-between gap-space-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-72 h-72 bg-secondary-container/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="flex flex-col gap-space-md max-w-2xl relative z-10">
                  <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-widest">
                    {about.bottomCtaLabel}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-primary">
                    {about.bottomCtaTitle}
                  </h2>
                  <p className="font-body-lg text-body-lg text-primary-fixed">
                    {about.bottomCtaDescription}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-space-md shrink-0 relative z-10">
                  <Link
                    href="/donate"
                    className="px-8 py-4 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-md hover:bg-secondary-fixed transition-all"
                  >
                    {about.bottomCtaPrimaryText}
                  </Link>
                  <RescueInquiryModalTrigger
                    buttonLabel={about.bottomCtaSecondaryText}
                    defaultType="volunteer"
                    buttonClassName="px-8 py-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-tertiary-container transition-all cursor-pointer inline-flex items-center gap-2"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
