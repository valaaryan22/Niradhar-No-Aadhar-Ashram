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
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 sm:h-20 max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial">
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-primary hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px] sm:text-[24px]">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-space-sm min-w-0 flex-1 lg:flex-initial"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-primary-container text-[18px] sm:text-[22px]">
                volunteer_activism
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-bold text-[15px] sm:text-[20px] text-primary leading-tight truncate">
                {settings.siteName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-on-surface-variant uppercase tracking-wider truncate">
                {settings.siteTagline}
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-space-lg shrink-0">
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

        <div className="flex items-center gap-1.5 sm:gap-space-md shrink-0">
          <a
            aria-label="WhatsApp Quick Contact"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed hover:bg-tertiary-container hover:text-on-tertiary-container transition-colors shrink-0"
            href={`https://wa.me/${settings.whatsappNumber}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
              chat
            </span>
          </a>
          <Link
            href="/donate"
            className="px-3 sm:px-6 py-2 sm:py-2.5 rounded-full bg-primary text-on-primary font-semibold text-[13px] sm:text-[16px] whitespace-nowrap hover:bg-primary-container hover:text-on-primary-container transition-all shadow-[0_4px_20px_-2px_rgba(124,45,18,0.18)]"
          >
            <span className="sm:hidden">Donate</span>
            <span className="hidden sm:inline">Donate Now</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-4 sm:px-6 py-4 flex flex-col gap-2 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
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
                className={`py-2.5 px-4 rounded-DEFAULT font-label-lg ${
                  active
                    ? "bg-primary-fixed text-primary font-bold"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 rounded-full bg-primary text-on-primary font-label-lg text-center"
            >
              Donate Now
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              rel="noopener noreferrer"
              target="_blank"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-4 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-center inline-flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>WhatsApp Quick Help</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
