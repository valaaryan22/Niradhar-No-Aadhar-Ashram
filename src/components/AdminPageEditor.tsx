"use client";

import { useState } from "react";
import { CloudinaryImageField } from "./CloudinaryImageField";
import type { ISiteSettings } from "@/models/SiteSettings";

type PageSectionKey =
  | "home"
  | "about"
  | "programs"
  | "gallery"
  | "donate"
  | "legal"
  | "global";

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  multiline?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="font-label-sm uppercase text-on-surface-variant block mb-1">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={2}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
      ) : (
        <input
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 rounded-DEFAULT bg-surface-container-low text-sm focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
      )}
    </div>
  );
}

export function AdminPageEditor({
  settings,
  onChange,
  onSave,
}: {
  settings: ISiteSettings;
  onChange: (next: ISiteSettings) => void;
  onSave: (e: React.FormEvent) => void;
}) {
  const [subTab, setSubTab] = useState<PageSectionKey>("home");

  const setHome = (patch: Partial<ISiteSettings["homeContent"]>) =>
    onChange({ ...settings, homeContent: { ...settings.homeContent, ...patch } });

  const setAbout = (patch: Partial<ISiteSettings["aboutContent"]>) =>
    onChange({
      ...settings,
      aboutContent: { ...settings.aboutContent, ...patch },
    });

  const setProgramsCfg = (patch: Partial<ISiteSettings["programsContent"]>) =>
    onChange({
      ...settings,
      programsContent: { ...settings.programsContent, ...patch },
    });

  const setGalleryCfg = (patch: Partial<ISiteSettings["galleryContent"]>) =>
    onChange({
      ...settings,
      galleryContent: { ...settings.galleryContent, ...patch },
    });

  const setDonate = (patch: Partial<ISiteSettings["donateContent"]>) =>
    onChange({
      ...settings,
      donateContent: { ...settings.donateContent, ...patch },
    });

  return (
    <form onSubmit={onSave} className="flex flex-col gap-6">
      {/* Sub-tabs per page */}
      <div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["home", "Home Page"],
              ["about", "About Us Page"],
              ["programs", "Programs Page"],
              ["gallery", "Gallery Page"],
              ["donate", "Donate & QR Page"],
              ["legal", "Terms & Privacy"],
              ["global", "Header, Footer & Trust"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSubTab(key)}
              className={`px-4 py-2 rounded-full font-label-md text-xs sm:text-sm cursor-pointer transition-colors ${
                subTab === key
                  ? "bg-primary-container text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-primary-fixed"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md shadow-md hover:bg-primary-container transition-colors cursor-pointer"
        >
          Save All Changes
        </button>
      </div>

      {/* HOME PAGE */}
      {subTab === "home" && (
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">1. Home Hero &amp; Helpline Card</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Hero Badge"
                value={settings.homeContent.heroBadge}
                onChange={(v) => setHome({ heroBadge: v })}
              />
              <Field
                label="Hero Title"
                value={settings.homeContent.heroTitle}
                onChange={(v) => setHome({ heroTitle: v })}
              />
              <Field
                label="Primary Button Text"
                value={settings.homeContent.heroPrimaryCta}
                onChange={(v) => setHome({ heroPrimaryCta: v })}
              />
              <Field
                label="Secondary Button Text"
                value={settings.homeContent.heroSecondaryCta}
                onChange={(v) => setHome({ heroSecondaryCta: v })}
              />
              <Field
                label="Helpline Card Title"
                value={settings.helplineCardTitle}
                onChange={(v) => onChange({ ...settings, helplineCardTitle: v })}
              />
              <Field
                label="Helpline Region Label"
                value={settings.helplineRegionLabel}
                onChange={(v) =>
                  onChange({ ...settings, helplineRegionLabel: v })
                }
              />
            </div>
            <Field
              label="Hero Subtitle"
              multiline
              value={settings.homeContent.heroSubtitle}
              onChange={(v) => setHome({ heroSubtitle: v })}
            />
            <Field
              label="Helpline Card Description"
              multiline
              value={settings.helplineCardDescription}
              onChange={(v) =>
                onChange({ ...settings, helplineCardDescription: v })
              }
            />
            <CloudinaryImageField
              label="Home Hero Image"
              value={settings.homeContent.heroImageUrl}
              folder="home"
              usedIn="home-hero"
              onChange={(url, publicId) =>
                setHome({ heroImageUrl: url, heroImagePublicId: publicId })
              }
            />
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              2. Home About &amp; Gujarati Quote
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Section Label"
                value={settings.homeContent.aboutSectionLabel}
                onChange={(v) => setHome({ aboutSectionLabel: v })}
              />
              <Field
                label="About Title"
                value={settings.homeContent.aboutTitle}
                onChange={(v) => setHome({ aboutTitle: v })}
              />
              <Field
                label="Gujarati Quote"
                value={settings.homeContent.gujaratiQuote}
                onChange={(v) => setHome({ gujaratiQuote: v })}
              />
              <Field
                label="Quote English Translation"
                value={settings.homeContent.gujaratiQuoteTranslation}
                onChange={(v) => setHome({ gujaratiQuoteTranslation: v })}
              />
              <Field
                label="Stat 1 Value"
                value={settings.homeContent.aboutStat1Value}
                onChange={(v) => setHome({ aboutStat1Value: v })}
              />
              <Field
                label="Stat 1 Label"
                value={settings.homeContent.aboutStat1Label}
                onChange={(v) => setHome({ aboutStat1Label: v })}
              />
              <Field
                label="Stat 2 Value"
                value={settings.homeContent.aboutStat2Value}
                onChange={(v) => setHome({ aboutStat2Value: v })}
              />
              <Field
                label="Stat 2 Label"
                value={settings.homeContent.aboutStat2Label}
                onChange={(v) => setHome({ aboutStat2Label: v })}
              />
            </div>
            <Field
              label="About Paragraph 1"
              multiline
              value={settings.homeContent.aboutParagraph1}
              onChange={(v) => setHome({ aboutParagraph1: v })}
            />
            <Field
              label="About Paragraph 2"
              multiline
              value={settings.homeContent.aboutParagraph2}
              onChange={(v) => setHome({ aboutParagraph2: v })}
            />
            <Field
              label="Read More Button Text"
              value={settings.homeContent.aboutReadMoreLabel}
              onChange={(v) => setHome({ aboutReadMoreLabel: v })}
            />
            <CloudinaryImageField
              label="Home About Image"
              value={settings.homeContent.aboutImageUrl}
              folder="home"
              usedIn="home-about"
              onChange={(url, publicId) =>
                setHome({ aboutImageUrl: url, aboutImagePublicId: publicId })
              }
            />
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              3. Mission Pillars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field
                label="Section Label"
                value={settings.homeContent.missionSectionLabel}
                onChange={(v) => setHome({ missionSectionLabel: v })}
              />
              <Field
                label="Section Title"
                value={settings.homeContent.missionSectionTitle}
                onChange={(v) => setHome({ missionSectionTitle: v })}
              />
              <Field
                label="Section Subtitle"
                value={settings.homeContent.missionSectionSubtitle}
                onChange={(v) => setHome({ missionSectionSubtitle: v })}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {settings.homeContent.missionPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-DEFAULT bg-surface-container-low/60 space-y-2 border border-outline-variant/30"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <Field
                      label={`Pillar ${idx + 1} Title`}
                      value={pillar.title}
                      onChange={(v) => {
                        const next = [...settings.homeContent.missionPillars];
                        next[idx] = { ...pillar, title: v };
                        setHome({ missionPillars: next });
                      }}
                    />
                    <Field
                      label="Material Icon"
                      value={pillar.icon}
                      onChange={(v) => {
                        const next = [...settings.homeContent.missionPillars];
                        next[idx] = { ...pillar, icon: v };
                        setHome({ missionPillars: next });
                      }}
                    />
                  </div>
                  <Field
                    label="Description"
                    multiline
                    value={pillar.description}
                    onChange={(v) => {
                      const next = [...settings.homeContent.missionPillars];
                      next[idx] = { ...pillar, description: v };
                      setHome({ missionPillars: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              4. Impact Counters, Quick Donate &amp; Section Headings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {settings.homeContent.impactStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-DEFAULT bg-surface-container-low/60 grid grid-cols-2 gap-2 border border-outline-variant/30"
                >
                  <Field
                    label={`Stat ${idx + 1} Target`}
                    type="number"
                    value={stat.target}
                    onChange={(v) => {
                      const next = [...settings.homeContent.impactStats];
                      next[idx] = { ...stat, target: Number(v) };
                      setHome({ impactStats: next });
                    }}
                  />
                  <Field
                    label="Suffix"
                    value={stat.suffix}
                    onChange={(v) => {
                      const next = [...settings.homeContent.impactStats];
                      next[idx] = { ...stat, suffix: v };
                      setHome({ impactStats: next });
                    }}
                  />
                  <Field
                    label="Label"
                    value={stat.label}
                    onChange={(v) => {
                      const next = [...settings.homeContent.impactStats];
                      next[idx] = { ...stat, label: v };
                      setHome({ impactStats: next });
                    }}
                  />
                  <Field
                    label="Sublabel"
                    value={stat.sublabel}
                    onChange={(v) => {
                      const next = [...settings.homeContent.impactStats];
                      next[idx] = { ...stat, sublabel: v };
                      setHome({ impactStats: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <Field
                label="Programs Label"
                value={settings.homeContent.programsSectionLabel}
                onChange={(v) => setHome({ programsSectionLabel: v })}
              />
              <Field
                label="Programs Title"
                value={settings.homeContent.programsSectionTitle}
                onChange={(v) => setHome({ programsSectionTitle: v })}
              />
              <Field
                label="View All Programs Label"
                value={settings.homeContent.programsViewAllLabel}
                onChange={(v) => setHome({ programsViewAllLabel: v })}
              />
              <Field
                label="Gallery Strip Label"
                value={settings.homeContent.gallerySectionLabel}
                onChange={(v) => setHome({ gallerySectionLabel: v })}
              />
              <Field
                label="Gallery Strip Title"
                value={settings.homeContent.gallerySectionTitle}
                onChange={(v) => setHome({ gallerySectionTitle: v })}
              />
              <Field
                label="Donate CTA Badge"
                value={settings.homeContent.donationCtaBadge}
                onChange={(v) => setHome({ donationCtaBadge: v })}
              />
              <Field
                label="Donate CTA Title"
                value={settings.homeContent.donationCtaTitle}
                onChange={(v) => setHome({ donationCtaTitle: v })}
              />
              <Field
                label="Testimonials Label"
                value={settings.homeContent.testimonialsSectionLabel}
                onChange={(v) => setHome({ testimonialsSectionLabel: v })}
              />
              <Field
                label="Testimonials Title"
                value={settings.homeContent.testimonialsSectionTitle}
                onChange={(v) => setHome({ testimonialsSectionTitle: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {settings.homeContent.donationQuickTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Tier ${idx + 1} Amount (₹)`}
                    type="number"
                    value={tier.amount}
                    onChange={(v) => {
                      const next = [
                        ...settings.homeContent.donationQuickTiers,
                      ];
                      next[idx] = { ...tier, amount: Number(v) };
                      setHome({ donationQuickTiers: next });
                    }}
                  />
                  <Field
                    label="Impact Message"
                    multiline
                    value={tier.impactText}
                    onChange={(v) => {
                      const next = [
                        ...settings.homeContent.donationQuickTiers,
                      ];
                      next[idx] = { ...tier, impactText: v };
                      setHome({ donationQuickTiers: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABOUT PAGE */}
      {subTab === "about" && (
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              1. About Hero &amp; Stats
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Hero Badge"
                value={settings.aboutContent.heroBadge}
                onChange={(v) => setAbout({ heroBadge: v })}
              />
              <Field
                label="Hero Title"
                value={settings.aboutContent.heroTitle}
                onChange={(v) => setAbout({ heroTitle: v })}
              />
              <Field
                label="Primary Button Text"
                value={settings.aboutContent.heroPrimaryCta}
                onChange={(v) => setAbout({ heroPrimaryCta: v })}
              />
              <Field
                label="Secondary Button Text"
                value={settings.aboutContent.heroSecondaryCta}
                onChange={(v) => setAbout({ heroSecondaryCta: v })}
              />
              <Field
                label="Card Small Label"
                value={settings.aboutContent.heroCardLabel}
                onChange={(v) => setAbout({ heroCardLabel: v })}
              />
              <Field
                label="Card Title"
                value={settings.aboutContent.heroCardTitle}
                onChange={(v) => setAbout({ heroCardTitle: v })}
              />
            </div>
            <Field
              label="Hero Subtitle"
              multiline
              value={settings.aboutContent.heroSubtitle}
              onChange={(v) => setAbout({ heroSubtitle: v })}
            />
            <CloudinaryImageField
              label="About Hero Image"
              value={settings.aboutContent.heroImageUrl}
              folder="about"
              usedIn="about-hero"
              onChange={(url, publicId) =>
                setAbout({ heroImageUrl: url, heroImagePublicId: publicId })
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {settings.aboutContent.heroStats.map((st, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Stat ${idx + 1} Value`}
                    value={st.value}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.heroStats];
                      next[idx] = { ...st, value: v };
                      setAbout({ heroStats: next });
                    }}
                  />
                  <Field
                    label="Label"
                    value={st.label}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.heroStats];
                      next[idx] = { ...st, label: v };
                      setAbout({ heroStats: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              2. Story, Campus Map &amp; Timeline Milestones
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Story Label"
                value={settings.aboutContent.storySectionLabel}
                onChange={(v) => setAbout({ storySectionLabel: v })}
              />
              <Field
                label="Story Title"
                value={settings.aboutContent.storyTitle}
                onChange={(v) => setAbout({ storyTitle: v })}
              />
              <Field
                label="Campus Map Title"
                value={settings.aboutContent.campusMapTitle}
                onChange={(v) => setAbout({ campusMapTitle: v })}
              />
              <Field
                label="Campus Map Region"
                value={settings.aboutContent.campusMapRegion}
                onChange={(v) => setAbout({ campusMapRegion: v })}
              />
            </div>
            <Field
              label="Story Description"
              multiline
              value={settings.aboutContent.storyDescription}
              onChange={(v) => setAbout({ storyDescription: v })}
            />
            <CloudinaryImageField
              label="Story Section Image"
              value={settings.aboutContent.storyImageUrl}
              folder="about"
              usedIn="about-story"
              onChange={(url, publicId) =>
                setAbout({ storyImageUrl: url, storyImagePublicId: publicId })
              }
            />
            <CloudinaryImageField
              label="Campus Map / Location Image"
              value={settings.aboutContent.campusMapImageUrl}
              folder="about"
              usedIn="about-map"
              onChange={(url, publicId) =>
                setAbout({
                  campusMapImageUrl: url,
                  campusMapImagePublicId: publicId,
                })
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {settings.aboutContent.milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-DEFAULT bg-surface-container-low/60 space-y-2 border border-outline-variant/30"
                >
                  <div className="grid grid-cols-3 gap-2">
                    <Field
                      label="Year"
                      value={m.year}
                      onChange={(v) => {
                        const next = [...settings.aboutContent.milestones];
                        next[idx] = { ...m, year: v };
                        setAbout({ milestones: next });
                      }}
                    />
                    <Field
                      label="Badge"
                      value={m.badge}
                      onChange={(v) => {
                        const next = [...settings.aboutContent.milestones];
                        next[idx] = { ...m, badge: v };
                        setAbout({ milestones: next });
                      }}
                    />
                    <Field
                      label="Title"
                      value={m.title}
                      onChange={(v) => {
                        const next = [...settings.aboutContent.milestones];
                        next[idx] = { ...m, title: v };
                        setAbout({ milestones: next });
                      }}
                    />
                  </div>
                  <Field
                    label="Description"
                    multiline
                    value={m.description}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.milestones];
                      next[idx] = { ...m, description: v };
                      setAbout({ milestones: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              3. Mission, Vision, Core Values &amp; Governance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Purpose Label"
                value={settings.aboutContent.purposeSectionLabel}
                onChange={(v) => setAbout({ purposeSectionLabel: v })}
              />
              <Field
                label="Purpose Title"
                value={settings.aboutContent.purposeSectionTitle}
                onChange={(v) => setAbout({ purposeSectionTitle: v })}
              />
              <Field
                label="Mission Title"
                value={settings.aboutContent.missionTitle}
                onChange={(v) => setAbout({ missionTitle: v })}
              />
              <Field
                label="Vision Title"
                value={settings.aboutContent.visionTitle}
                onChange={(v) => setAbout({ visionTitle: v })}
              />
              <Field
                label="Mission Description"
                multiline
                value={settings.aboutContent.missionDescription}
                onChange={(v) => setAbout({ missionDescription: v })}
              />
              <Field
                label="Vision Description"
                multiline
                value={settings.aboutContent.visionDescription}
                onChange={(v) => setAbout({ visionDescription: v })}
              />
              <Field
                label="Mission Bullet"
                value={settings.aboutContent.missionBullet}
                onChange={(v) => setAbout({ missionBullet: v })}
              />
              <Field
                label="Vision Bullet"
                value={settings.aboutContent.visionBullet}
                onChange={(v) => setAbout({ visionBullet: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <Field
                label="Values Label"
                value={settings.aboutContent.valuesSectionLabel}
                onChange={(v) => setAbout({ valuesSectionLabel: v })}
              />
              <Field
                label="Values Title"
                value={settings.aboutContent.valuesSectionTitle}
                onChange={(v) => setAbout({ valuesSectionTitle: v })}
              />
              <Field
                label="Values Subtitle"
                value={settings.aboutContent.valuesSectionSubtitle}
                onChange={(v) => setAbout({ valuesSectionSubtitle: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {settings.aboutContent.coreValues.map((cv, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label="Gujarati Term"
                    value={cv.gujaratiTerm}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.coreValues];
                      next[idx] = { ...cv, gujaratiTerm: v };
                      setAbout({ coreValues: next });
                    }}
                  />
                  <Field
                    label="Title"
                    value={cv.title}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.coreValues];
                      next[idx] = { ...cv, title: v };
                      setAbout({ coreValues: next });
                    }}
                  />
                  <Field
                    label="Description"
                    multiline
                    value={cv.description}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.coreValues];
                      next[idx] = { ...cv, description: v };
                      setAbout({ coreValues: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <Field
                label="Team Section Label"
                value={settings.aboutContent.teamSectionLabel}
                onChange={(v) => setAbout({ teamSectionLabel: v })}
              />
              <Field
                label="Team Section Title"
                value={settings.aboutContent.teamSectionTitle}
                onChange={(v) => setAbout({ teamSectionTitle: v })}
              />
              <Field
                label="Team Section Subtitle"
                value={settings.aboutContent.teamSectionSubtitle}
                onChange={(v) => setAbout({ teamSectionSubtitle: v })}
              />
              <Field
                label="Governance Label"
                value={settings.aboutContent.governanceSectionLabel}
                onChange={(v) => setAbout({ governanceSectionLabel: v })}
              />
              <Field
                label="Governance Title"
                value={settings.aboutContent.governanceSectionTitle}
                onChange={(v) => setAbout({ governanceSectionTitle: v })}
              />
              <Field
                label="Governance Description"
                value={settings.aboutContent.governanceDescription}
                onChange={(v) => setAbout({ governanceDescription: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {settings.aboutContent.governanceBadges.map((gb, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Badge ${idx + 1} Title`}
                    value={gb.title}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.governanceBadges];
                      next[idx] = { ...gb, title: v };
                      setAbout({ governanceBadges: next });
                    }}
                  />
                  <Field
                    label="Subtitle"
                    value={gb.subtitle}
                    onChange={(v) => {
                      const next = [...settings.aboutContent.governanceBadges];
                      next[idx] = { ...gb, subtitle: v };
                      setAbout({ governanceBadges: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <Field
                label="Bottom CTA Label"
                value={settings.aboutContent.bottomCtaLabel}
                onChange={(v) => setAbout({ bottomCtaLabel: v })}
              />
              <Field
                label="Bottom CTA Title"
                value={settings.aboutContent.bottomCtaTitle}
                onChange={(v) => setAbout({ bottomCtaTitle: v })}
              />
              <Field
                label="Bottom CTA Description"
                value={settings.aboutContent.bottomCtaDescription}
                onChange={(v) => setAbout({ bottomCtaDescription: v })}
              />
              <Field
                label="Primary Button Text"
                value={settings.aboutContent.bottomCtaPrimaryText}
                onChange={(v) => setAbout({ bottomCtaPrimaryText: v })}
              />
              <Field
                label="Secondary Button Text"
                value={settings.aboutContent.bottomCtaSecondaryText}
                onChange={(v) => setAbout({ bottomCtaSecondaryText: v })}
              />
            </div>
          </div>
        </div>
      )}

      {/* PROGRAMS PAGE */}
      {subTab === "programs" && (
        <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
          <h2 className="font-headline-md text-primary">
            Programs Page Text &amp; Transparency Banner
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Hero Badge"
              value={settings.programsContent.heroBadge}
              onChange={(v) => setProgramsCfg({ heroBadge: v })}
            />
            <Field
              label="Hero Title"
              value={settings.programsContent.heroTitle}
              onChange={(v) => setProgramsCfg({ heroTitle: v })}
            />
          </div>
          <Field
            label="Hero Subtitle"
            multiline
            value={settings.programsContent.heroSubtitle}
            onChange={(v) => setProgramsCfg({ heroSubtitle: v })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Trust Banner Badge"
              value={settings.programsContent.trustBannerBadge}
              onChange={(v) => setProgramsCfg({ trustBannerBadge: v })}
            />
            <Field
              label="Trust Banner Title"
              value={settings.programsContent.trustBannerTitle}
              onChange={(v) => setProgramsCfg({ trustBannerTitle: v })}
            />
          </div>
          <Field
            label="Trust Banner Description"
            multiline
            value={settings.programsContent.trustBannerDescription}
            onChange={(v) => setProgramsCfg({ trustBannerDescription: v })}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {settings.programsContent.trustPills.map((pill, idx) => (
              <Field
                key={idx}
                label={`Trust Pill ${idx + 1}`}
                value={pill}
                onChange={(v) => {
                  const next = [...settings.programsContent.trustPills];
                  next[idx] = v;
                  setProgramsCfg({ trustPills: next });
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* GALLERY PAGE */}
      {subTab === "gallery" && (
        <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
          <h2 className="font-headline-md text-primary">
            Gallery &amp; Video Stories Page Text
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Hero Badge"
              value={settings.galleryContent.heroBadge}
              onChange={(v) => setGalleryCfg({ heroBadge: v })}
            />
            <Field
              label="Hero Title"
              value={settings.galleryContent.heroTitle}
              onChange={(v) => setGalleryCfg({ heroTitle: v })}
            />
            <Field
              label="Field Section Label"
              value={settings.galleryContent.fieldSectionLabel}
              onChange={(v) => setGalleryCfg({ fieldSectionLabel: v })}
            />
            <Field
              label="Field Section Title"
              value={settings.galleryContent.fieldSectionTitle}
              onChange={(v) => setGalleryCfg({ fieldSectionTitle: v })}
            />
            <Field
              label="Video Section Label"
              value={settings.galleryContent.videoSectionLabel}
              onChange={(v) => setGalleryCfg({ videoSectionLabel: v })}
            />
            <Field
              label="Video Section Title"
              value={settings.galleryContent.videoSectionTitle}
              onChange={(v) => setGalleryCfg({ videoSectionTitle: v })}
            />
            <Field
              label="Watch All Link Text"
              value={settings.galleryContent.videoWatchAllLabel}
              onChange={(v) => setGalleryCfg({ videoWatchAllLabel: v })}
            />
            <Field
              label="CTA Badge"
              value={settings.galleryContent.ctaBadge}
              onChange={(v) => setGalleryCfg({ ctaBadge: v })}
            />
            <Field
              label="CTA Banner Title"
              value={settings.galleryContent.ctaTitle}
              onChange={(v) => setGalleryCfg({ ctaTitle: v })}
            />
            <Field
              label="CTA Button Text"
              value={settings.galleryContent.ctaButtonText}
              onChange={(v) => setGalleryCfg({ ctaButtonText: v })}
            />
          </div>
          <Field
            label="Hero Subtitle"
            multiline
            value={settings.galleryContent.heroSubtitle}
            onChange={(v) => setGalleryCfg({ heroSubtitle: v })}
          />
          <Field
            label="CTA Description"
            multiline
            value={settings.galleryContent.ctaDescription}
            onChange={(v) => setGalleryCfg({ ctaDescription: v })}
          />
        </div>
      )}

      {/* DONATE & QR PAGE */}
      {subTab === "donate" && (
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              Donate Hero, Payment QR Code &amp; Bank Details
            </h2>
            <CloudinaryImageField
              label="Official Payment QR Code Image (Leave blank to auto-generate dynamic UPI QR from UPI ID)"
              value={settings.upiQrImageUrl || ""}
              folder="qr-codes"
              usedIn="donate-qr"
              onChange={(url, publicId) =>
                onChange({
                  ...settings,
                  upiQrImageUrl: url,
                  upiQrImagePublicId: publicId || "",
                })
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field
                label="Official UPI ID"
                value={settings.upiId}
                onChange={(v) => onChange({ ...settings, upiId: v })}
              />
              <Field
                label="UPI Payee Name"
                value={settings.upiPayeeName}
                onChange={(v) => onChange({ ...settings, upiPayeeName: v })}
              />
              <Field
                label="Bank Account Name"
                value={settings.bankAccountName}
                onChange={(v) => onChange({ ...settings, bankAccountName: v })}
              />
              <Field
                label="Bank Account Number"
                value={settings.bankAccountNumber}
                onChange={(v) =>
                  onChange({ ...settings, bankAccountNumber: v })
                }
              />
              <Field
                label="IFSC Code"
                value={settings.bankIfsc}
                onChange={(v) => onChange({ ...settings, bankIfsc: v })}
              />
              <Field
                label="Bank & Branch"
                value={settings.bankBranch}
                onChange={(v) => onChange({ ...settings, bankBranch: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
              <Field
                label="Donate Hero Badge"
                value={settings.donateContent.heroBadge}
                onChange={(v) => setDonate({ heroBadge: v })}
              />
              <Field
                label="Donate Hero Title"
                value={settings.donateContent.heroTitle}
                onChange={(v) => setDonate({ heroTitle: v })}
              />
              <Field
                label="Impact Card Label"
                value={settings.donateContent.heroImpactLabel}
                onChange={(v) => setDonate({ heroImpactLabel: v })}
              />
              <Field
                label="Impact Card Value"
                value={settings.donateContent.heroImpactValue}
                onChange={(v) => setDonate({ heroImpactValue: v })}
              />
            </div>
            <Field
              label="Donate Hero Subtitle"
              multiline
              value={settings.donateContent.heroSubtitle}
              onChange={(v) => setDonate({ heroSubtitle: v })}
            />
            <CloudinaryImageField
              label="Donate Hero Image"
              value={settings.donateContent.heroImageUrl}
              folder="donate"
              usedIn="donate-hero"
              onChange={(url, publicId) =>
                setDonate({ heroImageUrl: url, heroImagePublicId: publicId })
              }
            />
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <h2 className="font-headline-md text-primary">
              Form Headings, Preset Amounts, Causes &amp; Audit Cards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Field
                label="Step 1 Title"
                value={settings.donateContent.amountSectionTitle}
                onChange={(v) => setDonate({ amountSectionTitle: v })}
              />
              <Field
                label="Step 2 Title"
                value={settings.donateContent.purposeSectionTitle}
                onChange={(v) => setDonate({ purposeSectionTitle: v })}
              />
              <Field
                label="Step 3 Title"
                value={settings.donateContent.donorSectionTitle}
                onChange={(v) => setDonate({ donorSectionTitle: v })}
              />
              <Field
                label="Razorpay Card Title"
                value={settings.donateContent.razorpayTitle}
                onChange={(v) => setDonate({ razorpayTitle: v })}
              />
              <Field
                label="QR Card Title"
                value={settings.donateContent.qrSectionTitle}
                onChange={(v) => setDonate({ qrSectionTitle: v })}
              />
              <Field
                label="Bank Card Title"
                value={settings.donateContent.bankSectionTitle}
                onChange={(v) => setDonate({ bankSectionTitle: v })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {settings.donateContent.amountPresets.map((preset, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Amount ${idx + 1} (₹)`}
                    type="number"
                    value={preset.amount}
                    onChange={(v) => {
                      const next = [...settings.donateContent.amountPresets];
                      next[idx] = { ...preset, amount: Number(v) };
                      setDonate({ amountPresets: next });
                    }}
                  />
                  <Field
                    label="Impact Label"
                    value={preset.label}
                    onChange={(v) => {
                      const next = [...settings.donateContent.amountPresets];
                      next[idx] = { ...preset, label: v };
                      setDonate({ amountPresets: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {settings.donateContent.purposes.map((purpose, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Purpose ${idx + 1} Name`}
                    value={purpose.name}
                    onChange={(v) => {
                      const next = [...settings.donateContent.purposes];
                      next[idx] = { ...purpose, name: v };
                      setDonate({ purposes: next });
                    }}
                  />
                  <Field
                    label="Icon Name"
                    value={purpose.icon}
                    onChange={(v) => {
                      const next = [...settings.donateContent.purposes];
                      next[idx] = { ...purpose, icon: v };
                      setDonate({ purposes: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <Field
                label="Audit Section Label"
                value={settings.donateContent.auditSectionLabel}
                onChange={(v) => setDonate({ auditSectionLabel: v })}
              />
              <Field
                label="Audit Section Title"
                value={settings.donateContent.auditSectionTitle}
                onChange={(v) => setDonate({ auditSectionTitle: v })}
              />
              <Field
                label="Audit Section Description"
                value={settings.donateContent.auditSectionDescription}
                onChange={(v) => setDonate({ auditSectionDescription: v })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {settings.donateContent.auditCards.map((ac, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-DEFAULT bg-surface-container-low/60 space-y-2"
                >
                  <Field
                    label={`Audit Card ${idx + 1} Title`}
                    value={ac.title}
                    onChange={(v) => {
                      const next = [...settings.donateContent.auditCards];
                      next[idx] = { ...ac, title: v };
                      setDonate({ auditCards: next });
                    }}
                  />
                  <Field
                    label="Description"
                    multiline
                    value={ac.description}
                    onChange={(v) => {
                      const next = [...settings.donateContent.auditCards];
                      next[idx] = { ...ac, description: v };
                      setDonate({ auditCards: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL / HEADER / FOOTER / TRUST */}
      {subTab === "global" && (
        <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
          <h2 className="font-headline-md text-primary">
            Ashram Identity, Helplines, Socials &amp; Footer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Field
              label="Site Name"
              value={settings.siteName}
              onChange={(v) => onChange({ ...settings, siteName: v })}
            />
            <Field
              label="Site Tagline"
              value={settings.siteTagline}
              onChange={(v) => onChange({ ...settings, siteTagline: v })}
            />
            <Field
              label="Campus Address"
              value={settings.address}
              onChange={(v) => onChange({ ...settings, address: v })}
            />
            <Field
              label="Helpline 1"
              value={settings.helpline1}
              onChange={(v) => onChange({ ...settings, helpline1: v })}
            />
            <Field
              label="Helpline 2"
              value={settings.helpline2}
              onChange={(v) => onChange({ ...settings, helpline2: v })}
            />
            <Field
              label="WhatsApp Digits (with 91)"
              value={settings.whatsappNumber}
              onChange={(v) => onChange({ ...settings, whatsappNumber: v })}
            />
            <Field
              label="Instagram Handle"
              value={settings.instagramHandle}
              onChange={(v) => onChange({ ...settings, instagramHandle: v })}
            />
            <Field
              label="Instagram Posts Count"
              value={settings.instagramPostsCount}
              onChange={(v) =>
                onChange({ ...settings, instagramPostsCount: v })
              }
            />
            <Field
              label="Instagram Followers Count"
              value={settings.instagramFollowersCount}
              onChange={(v) =>
                onChange({ ...settings, instagramFollowersCount: v })
              }
            />
            <Field
              label="Trust 80G Reg No."
              value={settings.trust80GNo}
              onChange={(v) => onChange({ ...settings, trust80GNo: v })}
            />
            <Field
              label="Direct Spend %"
              type="number"
              value={settings.directProgramSpendPercent}
              onChange={(v) =>
                onChange({
                  ...settings,
                  directProgramSpendPercent: Number(v),
                })
              }
            />
            <Field
              label="Audit Fiscal Year"
              value={settings.auditFiscalYear}
              onChange={(v) => onChange({ ...settings, auditFiscalYear: v })}
            />
          </div>
          <Field
            label="Instagram Bio"
            multiline
            value={settings.instagramBio}
            onChange={(v) => onChange({ ...settings, instagramBio: v })}
          />
          <Field
            label="Footer Description"
            multiline
            value={settings.footerDescription}
            onChange={(v) => onChange({ ...settings, footerDescription: v })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Footer 80G Badge"
              value={settings.footer80GBadge}
              onChange={(v) => onChange({ ...settings, footer80GBadge: v })}
            />
            <Field
              label="Footer Bottom Tagline"
              value={settings.footerRightTagline}
              onChange={(v) => onChange({ ...settings, footerRightTagline: v })}
            />
          </div>
        </div>
      )}

      {/* TERMS & CONDITIONS + PRIVACY POLICY */}
      {subTab === "legal" && (
        <div className="flex flex-col gap-6">
          {(
            [
              ["termsContent", "Terms & Conditions Page (/terms)"],
              ["privacyContent", "Privacy Policy Page (/privacy)"],
            ] as const
          ).map(([docKey, heading]) => {
            const doc = settings[docKey];
            const updateDoc = (
              patch: Partial<ISiteSettings["termsContent"]>
            ) =>
              onChange({
                ...settings,
                [docKey]: { ...doc, ...patch },
              });

            return (
              <div
                key={docKey}
                className="bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-headline-md text-primary">{heading}</h2>
                  <button
                    type="button"
                    onClick={() =>
                      updateDoc({
                        sections: [
                          ...doc.sections,
                          {
                            heading: `${doc.sections.length + 1}. New Clause`,
                            body: "",
                          },
                        ],
                      })
                    }
                    className="px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                  >
                    + Add Section
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Field
                    label="Badge"
                    value={doc.badge}
                    onChange={(v) => updateDoc({ badge: v })}
                  />
                  <Field
                    label="Page Title"
                    value={doc.title}
                    onChange={(v) => updateDoc({ title: v })}
                  />
                  <Field
                    label="Last Updated"
                    value={doc.lastUpdated}
                    onChange={(v) => updateDoc({ lastUpdated: v })}
                  />
                </div>
                <Field
                  label="Introduction"
                  multiline
                  value={doc.intro}
                  onChange={(v) => updateDoc({ intro: v })}
                />

                <div className="space-y-3">
                  {doc.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-DEFAULT bg-surface-container-low/60 space-y-2 border border-outline-variant/30"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label-sm text-secondary uppercase">
                          Section {idx + 1}
                        </span>
                        {doc.sections.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateDoc({
                                sections: doc.sections.filter(
                                  (_, i) => i !== idx
                                ),
                              })
                            }
                            className="text-xs text-error hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <Field
                        label="Heading"
                        value={sec.heading}
                        onChange={(v) => {
                          const next = [...doc.sections];
                          next[idx] = { ...sec, heading: v };
                          updateDoc({ sections: next });
                        }}
                      />
                      <Field
                        label="Body"
                        multiline
                        value={sec.body}
                        onChange={(v) => {
                          const next = [...doc.sections];
                          next[idx] = { ...sec, body: v };
                          updateDoc({ sections: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </form>
  );
}
