"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ISiteSettings } from "@/models/SiteSettings";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar({ settings }: { settings: ISiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-space-md">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-surface-container transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
          <Link href="/" className="flex items-center gap-space-sm shrink-0 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-primary-container text-[22px]">
                volunteer_activism
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-headline-sm text-primary leading-tight truncate max-w-[175px] sm:max-w-none">
                {settings.siteName}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                {settings.siteTagline}
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-space-lg">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "font-label-lg text-label-lg transition-colors text-primary font-bold"
                    : "font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
          <a
            aria-label="WhatsApp Quick Contact"
            className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed hover:bg-tertiary-container hover:text-on-tertiary-container transition-colors"
            href={`https://wa.me/${settings.whatsappNumber}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
          </a>
          <Link
            href="/donate"
            className="px-4 sm:px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-all shadow-[0_4px_20px_-2px_rgba(124,45,18,0.18)]"
          >
            Donate Now
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-6 py-4 flex flex-col gap-3 shadow-lg">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 px-3 rounded-DEFAULT font-label-lg ${
                  active
                    ? "bg-primary-fixed text-primary font-bold"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/donate"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 px-4 rounded-full bg-primary text-on-primary font-label-lg text-center mt-1"
          >
            Donate Now
          </Link>
        </div>
      )}
    </header>
  );
}
