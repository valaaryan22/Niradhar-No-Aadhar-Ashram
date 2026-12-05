"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface ImpactStatItem {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export function ImpactCounters({ stats }: { stats: ImpactStatItem[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [values, setValues] = useState<string[]>(() =>
    stats.map((s) =>
      (s.decimals ? s.target.toFixed(s.decimals) : s.target.toLocaleString("en-IN")) +
      s.suffix
    )
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated.current) return;

    const runAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const duration = 1200;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(
          stats.map((s) => {
            const current = s.target * eased;
            const formatted =
              s.decimals && s.decimals > 0
                ? current.toFixed(s.decimals)
                : Math.floor(current).toLocaleString("en-IN");
            return `${formatted}${s.suffix}`;
          })
        );
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runAnimation();
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      runAnimation();
    }
  }, [stats]);

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 bg-primary-container text-on-primary"
      id="impact-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {stats.map((stat, idx) => (
            <div key={stat.label} className="flex flex-col gap-space-xs">
              <span className="font-display-hero text-display-hero text-on-primary">
                {values[idx]}
              </span>
              <span className="font-label-lg text-label-lg text-on-primary-container">
                {stat.label}
              </span>
              <span className="font-body-sm text-body-sm text-on-primary/80">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export interface QuickTier {
  amount: number;
  impactText: string;
}

export function QuickDonateBox({
  badge,
  title,
  tiers,
}: {
  badge: string;
  title: string;
  tiers: QuickTier[];
}) {
  const defaultIndex = tiers.length > 1 ? 1 : 0;
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);
  const activeTier = tiers[selectedIndex] || {
    amount: 1001,
    impactText:
      "₹1,001 provides nutritious meals and essential medical care for 5 rescued elders for a full day.",
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-surface">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="rounded-xl bg-surface-container-lowest p-5 sm:p-8 lg:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-secondary-container to-primary"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs self-start px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[16px]">
                  verified
                </span>
                <span className="font-label-sm text-label-sm uppercase">
                  {badge}
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                {title}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {activeTier.impactText}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-space-md">
              <div className="grid grid-cols-3 gap-2 sm:gap-space-sm">
                {tiers.map((tier, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={`${tier.amount}-${idx}`}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className={`py-2.5 sm:py-3 px-2 sm:px-4 rounded-full font-semibold text-sm sm:text-base transition-all cursor-pointer ${
                        isActive
                          ? "bg-primary text-on-primary shadow-md"
                          : "bg-surface-container text-on-surface hover:bg-primary-fixed"
                      }`}
                    >
                      ₹{tier.amount.toLocaleString("en-IN")}
                    </button>
                  );
                })}
              </div>
              <Link
                href={`/donate?amount=${activeTier.amount}`}
                className="w-full py-3.5 sm:py-4 px-5 sm:px-8 rounded-full bg-primary text-on-primary font-semibold text-sm sm:text-base hover:bg-primary-container hover:text-on-primary-container transition-all shadow-lg text-center inline-flex items-center justify-center gap-space-sm"
              >
                <span>
                  Donate ₹{activeTier.amount.toLocaleString("en-IN")} via
                  Razorpay / UPI
                </span>
                <span className="material-symbols-outlined text-[20px] shrink-0">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
