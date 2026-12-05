"use client";

import { useEffect, useState } from "react";
import { getYouTubeInfiniteEmbedUrl } from "@/lib/youtube";
import type { IGalleryItem } from "@/models/GalleryItem";
import type { IVideoStory } from "@/models/Community";
import type { ISiteSettings } from "@/models/SiteSettings";

const GALLERY_FILTERS = [
  { key: "all", label: "All Work" },
  { key: "rescue", label: "Rescue Operations" },
  { key: "annakshetra", label: "Annakshetra Seva" },
  { key: "somnath", label: "Somnath & Community Events" },
  { key: "health", label: "Health Camps" },
  { key: "reunion", label: "Family Reunions" },
] as const;

function categoryPillColor(category: string) {
  if (category === "somnath") return "bg-secondary text-on-secondary";
  if (category === "annakshetra" || category === "health") {
    return "bg-tertiary-container text-on-tertiary-container";
  }
  return "bg-primary text-on-primary";
}

export function GalleryClient({
  items,
  videos,
  settings,
}: {
  items: IGalleryItem[];
  videos: IVideoStory[];
  settings: ISiteSettings;
}) {
  const [filter, setFilter] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<IGalleryItem | null>(null);

  const visibleItems =
    filter === "all" ? items : items.filter((i) => i.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const tel1 = settings.helpline1.replace(/\s+/g, "");
  const gCfg = settings.galleryContent;

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Header & Instagram Profile Summary */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-16 lg:py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/50 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs self-start px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                <span
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span className="font-label-sm text-label-sm uppercase">
                  {gCfg.heroBadge}
                </span>
              </div>
              <h1 className="font-display-hero text-display-hero text-on-surface">
                {gCfg.heroTitle}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                {gCfg.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-space-md pt-2">
                <a
                  className="px-7 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container hover:text-on-primary-container transition-all inline-flex items-center gap-space-sm"
                  href="#gallery-grid"
                >
                  <span>Explore Our Work</span>
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_downward
                  </span>
                </a>
                <a
                  className="px-6 py-3.5 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:shadow-md transition-all inline-flex items-center gap-space-sm"
                  href={`tel:${tel1}`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    call
                  </span>
                  <span>24/7 Rescue: {settings.helpline1}</span>
                </a>
              </div>
            </div>

            {/* Social Profile Card */}
            <div className="lg:col-span-5">
              <div className="bg-surface-container-lowest rounded-lg p-6 lg:p-8 shadow-xl relative overflow-hidden">
                <div className="h-1.5 w-full bg-secondary-container absolute top-0 left-0" />
                <div className="flex items-start gap-space-md mb-space-md">
                  <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shrink-0 shadow-sm">
                    <span
                      className="material-symbols-outlined text-on-primary-container text-[32px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      volunteer_activism
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-space-xs">
                      <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
                        @{settings.instagramHandle}
                      </h2>
                      <span
                        className="material-symbols-outlined text-tertiary-container text-[18px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                    </div>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      Non-Governmental Organization (NGO)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-space-sm bg-surface-container-low rounded-DEFAULT p-4 mb-space-md text-center">
                  <div>
                    <div className="font-headline-md text-headline-md text-primary">
                      {settings.instagramPostsCount}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Posts
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md text-primary">
                      {settings.instagramFollowersCount}
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Followers
                    </div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md text-tertiary-container">
                      24/7
                    </div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Helpline
                    </div>
                  </div>
                </div>

                <p className="font-body-md text-body-md text-on-surface mb-space-md">
                  {settings.instagramBio}
                </p>

                <div className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant mb-space-lg">
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      call
                    </span>
                    <span>
                      {settings.helpline1} / {settings.helpline2}
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      link
                    </span>
                    <a
                      className="text-primary font-label-md text-label-md hover:underline truncate"
                      href={settings.linktreeUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {settings.linktreeUrl.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-space-sm">
                  <a
                    className="flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary font-label-md text-label-md text-center hover:bg-primary-container hover:text-on-primary-container transition-colors"
                    href={settings.instagramUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Follow on Instagram
                  </a>
                  <a
                    className="py-2.5 px-4 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md hover:bg-tertiary-container hover:text-on-tertiary-container transition-colors inline-flex items-center gap-space-xs"
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      chat
                    </span>
                    <span>Message</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Bar */}
      <section className="w-full bg-surface py-10" id="gallery-grid">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
            <div>
              <span className="font-label-sm text-label-sm text-primary uppercase">
                {gCfg.fieldSectionLabel}
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                {gCfg.fieldSectionTitle}
              </h2>
            </div>
            <span className="font-label-md text-label-md text-on-surface-variant bg-surface-container-low px-4 py-2 rounded-full self-start md:self-auto">
              Showing {visibleItems.length}{" "}
              {visibleItems.length === 1 ? "Story" : "Stories"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-space-sm">
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-5 py-2.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                    active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Responsive 3-Column Masonry Gallery */}
      <section className="w-full bg-surface pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-gutter-lg space-y-6">
            {visibleItems.map((item) => (
              <article
                key={item._id || item.title}
                onClick={() => setLightboxItem(item)}
                className="break-inside-avoid bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    alt={item.title}
                    className={`w-full ${
                      item.heightClass || "h-72"
                    } object-cover group-hover:scale-105 transition-transform duration-500`}
                    src={item.imageUrl}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                    <span
                      className={`px-3 py-1 rounded-full font-label-sm text-label-sm ${categoryPillColor(
                        item.category
                      )}`}
                    >
                      {item.categoryLabel}
                    </span>
                    <button
                      aria-label="Expand image"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxItem(item);
                      }}
                      className="w-10 h-10 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        open_in_full
                      </span>
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Video Stories 2-Column Section (YouTube Infinite Loop Embed) */}
      <section className="w-full bg-surface-container-low py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div>
              <span className="font-label-sm text-label-sm text-primary uppercase">
                {gCfg.videoSectionLabel}
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                {gCfg.videoSectionTitle}
              </h2>
            </div>
            <a
              className="font-label-lg text-label-lg text-primary hover:underline inline-flex items-center gap-space-xs"
              href={`${settings.instagramUrl}/reels/`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>{gCfg.videoWatchAllLabel}</span>
              <span className="material-symbols-outlined text-[20px]">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            {videos.map((v) => {
              const ytEmbedUrl = getYouTubeInfiniteEmbedUrl(v.videoUrl);

              return (
                <div
                  key={v._id || v.title}
                  className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  {ytEmbedUrl ? (
                    <div className="relative aspect-video w-full bg-on-surface overflow-hidden">
                      <iframe
                        src={ytEmbedUrl}
                        title={v.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                      <span className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-surface font-label-sm text-label-sm shadow-sm">
                        {v.durationLabel}
                      </span>
                    </div>
                  ) : (
                    <a
                      href={v.videoUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="relative h-72 overflow-hidden group block"
                    >
                      <img
                        alt={v.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={v.thumbnailUrl || ""}
                      />
                      <div className="absolute inset-0 bg-on-surface/30 group-hover:bg-on-surface/20 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <span
                            className="material-symbols-outlined text-[32px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            play_arrow
                          </span>
                        </div>
                      </div>
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-surface font-label-sm text-label-sm">
                        {v.durationLabel}
                      </span>
                    </a>
                  )}

                  <div className="p-6 lg:p-8 flex flex-col gap-2">
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {v.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {v.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Daily Transparency CTA Banner */}
      <section className="w-full bg-surface py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative rounded-xl bg-primary-container text-on-primary p-8 lg:p-14 overflow-hidden shadow-xl">
            <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-secondary-container/20 blur-2xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-surface-container-lowest/15 text-on-primary font-label-sm text-label-sm uppercase mb-space-md">
                  <span className="material-symbols-outlined text-[16px]">
                    photo_camera
                  </span>
                  <span>{gCfg.ctaBadge}</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-primary mb-space-sm">
                  {gCfg.ctaTitle}
                </h2>
                <p className="font-body-lg text-body-lg text-primary-fixed">
                  {gCfg.ctaDescription}{" "}
                  <strong className="text-on-primary">
                    @{settings.instagramHandle}
                  </strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-space-md shrink-0">
                <a
                  className="px-8 py-4 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-md hover:scale-105 transition-transform inline-flex items-center gap-space-sm"
                  href={settings.instagramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    open_in_new
                  </span>
                  <span>{gCfg.ctaButtonText}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          aria-modal="true"
          role="dialog"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-50 bg-on-surface/85 backdrop-blur-sm flex items-center justify-center p-4 lg:p-8"
        >
          <div className="relative max-w-4xl w-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl">
            <button
              aria-label="Close modal"
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center shadow-md hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">
                close
              </span>
            </button>
            <img
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain bg-on-surface/5"
              src={lightboxItem.imageUrl}
            />
            <div className="p-6 lg:p-8">
              <span className="inline-block px-3 py-1 rounded-full bg-primary-fixed text-primary font-label-sm mb-2">
                {lightboxItem.categoryLabel}
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                {lightboxItem.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
