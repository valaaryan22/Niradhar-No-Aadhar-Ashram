import Link from "next/link";
import type { ISiteSettings } from "@/models/SiteSettings";
import { RescueInquiryModalTrigger } from "./RescueInquiryModal";

export function Footer({ settings }: { settings: ISiteSettings }) {
  const tel1 = settings.helpline1.replace(/\s+/g, "");
  const tel2 = settings.helpline2.replace(/\s+/g, "");

  return (
    <footer className="w-full bg-surface-container-low pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg pb-12">
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary-container text-[20px]">
                  volunteer_activism
                </span>
              </div>
              <span className="font-headline-sm text-headline-sm text-primary">
                {settings.siteName.replace(" Ashram", "")}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {settings.footerDescription}
            </p>
            <div className="inline-flex items-center gap-space-xs self-start px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
              <span className="material-symbols-outlined text-[16px]">
                verified
              </span>
              <span className="font-label-md text-label-md">
                {settings.footer80GBadge}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="font-label-lg text-label-lg text-on-surface mb-space-xs">
              Quick Links
            </h3>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/"
            >
              Home
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/about"
            >
              About Us
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/programs"
            >
              Programs &amp; Seva
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/gallery"
            >
              Gallery
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/donate"
            >
              Donate Now
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/terms"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="/privacy"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="font-label-lg text-label-lg text-on-surface mb-space-xs">
              {settings.helplineCardTitle}
            </h3>
            <div className="flex items-start gap-space-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                call
              </span>
              <div className="flex flex-col font-body-sm text-body-sm">
                <a
                  className="hover:text-primary transition-colors"
                  href={`tel:${tel1}`}
                >
                  {settings.helpline1}
                </a>
                <a
                  className="hover:text-primary transition-colors"
                  href={`tel:${tel2}`}
                >
                  {settings.helpline2}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-space-sm text-on-surface-variant mt-space-xs">
              <span className="material-symbols-outlined text-primary text-[20px]">
                photo_camera
              </span>
              <a
                className="font-body-sm text-body-sm hover:text-primary transition-colors"
                href={settings.instagramUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                @{settings.instagramHandle}
              </a>
            </div>
            <div className="pt-2">
              <RescueInquiryModalTrigger />
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="font-label-lg text-label-lg text-on-surface mb-space-xs">
              Ashram Locations
            </h3>
            <div className="flex items-start gap-space-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                location_on
              </span>
              <p className="font-body-sm text-body-sm">{settings.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
          <span>
            © {new Date().getFullYear()} {settings.siteName}. All rights
            reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <span>•</span>
            <span>{settings.footerRightTagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
