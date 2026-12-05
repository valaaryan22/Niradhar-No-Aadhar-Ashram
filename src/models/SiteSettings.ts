import mongoose, { Schema, Model } from "mongoose";

export interface ISiteSettings {
  key: string;
  siteName: string;
  siteTagline: string;
  establishedYear: string;
  helpline1: string;
  helpline2: string;
  helplineCardTitle: string;
  helplineCardDescription: string;
  helplineRegionLabel: string;
  whatsappNumber: string;
  instagramHandle: string;
  instagramUrl: string;
  instagramPostsCount: string;
  instagramFollowersCount: string;
  instagramBio: string;
  linktreeUrl: string;
  address: string;
  footerDescription: string;
  footer80GBadge: string;
  footerRightTagline: string;
  upiId: string;
  upiPayeeName: string;
  upiQrImageUrl: string;
  upiQrImagePublicId?: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankBranch: string;
  trustRegNo: string;
  trust80GNo: string;
  trust12ANo: string;
  trustPan: string;
  directProgramSpendPercent: number;
  auditFiscalYear: string;
  homeContent: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    heroImagePublicId?: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    aboutSectionLabel: string;
    aboutTitle: string;
    aboutParagraph1: string;
    aboutParagraph2: string;
    aboutImageUrl: string;
    aboutImagePublicId?: string;
    gujaratiQuote: string;
    gujaratiQuoteTranslation: string;
    aboutStat1Value: string;
    aboutStat1Label: string;
    aboutStat2Value: string;
    aboutStat2Label: string;
    aboutReadMoreLabel: string;
    missionSectionLabel: string;
    missionSectionTitle: string;
    missionSectionSubtitle: string;
    missionPillars: Array<{
      icon: string;
      colorVariant: "primary" | "tertiary" | "secondary";
      title: string;
      description: string;
    }>;
    programsSectionLabel: string;
    programsSectionTitle: string;
    programsViewAllLabel: string;
    impactStats: Array<{
      target: number;
      decimals?: number;
      suffix: string;
      label: string;
      sublabel: string;
    }>;
    gallerySectionLabel: string;
    gallerySectionTitle: string;
    donationCtaBadge: string;
    donationCtaTitle: string;
    donationQuickTiers: Array<{
      amount: number;
      impactText: string;
    }>;
    testimonialsSectionLabel: string;
    testimonialsSectionTitle: string;
  };
  aboutContent: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    heroImagePublicId?: string;
    heroCardLabel: string;
    heroCardTitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroStats: Array<{ value: string; label: string }>;
    storySectionLabel: string;
    storyTitle: string;
    storyDescription: string;
    storyImageUrl: string;
    storyImagePublicId?: string;
    campusMapTitle: string;
    campusMapRegion: string;
    campusMapImageUrl: string;
    campusMapImagePublicId?: string;
    milestones: Array<{
      year: string;
      badge: string;
      title: string;
      description: string;
      highlight?: boolean;
      colorVariant?: "primary" | "secondary" | "tertiary";
    }>;
    purposeSectionLabel: string;
    purposeSectionTitle: string;
    missionTitle: string;
    missionDescription: string;
    missionBullet: string;
    visionTitle: string;
    visionDescription: string;
    visionBullet: string;
    valuesSectionLabel: string;
    valuesSectionTitle: string;
    valuesSectionSubtitle: string;
    coreValues: Array<{
      gujaratiTerm: string;
      title: string;
      description: string;
      icon: string;
      colorVariant: "primary" | "secondary" | "tertiary";
    }>;
    teamSectionLabel: string;
    teamSectionTitle: string;
    teamSectionSubtitle: string;
    governanceSectionLabel: string;
    governanceSectionTitle: string;
    governanceDescription: string;
    governanceBadges: Array<{
      icon: string;
      title: string;
      subtitle: string;
    }>;
    bottomCtaLabel: string;
    bottomCtaTitle: string;
    bottomCtaDescription: string;
    bottomCtaPrimaryText: string;
    bottomCtaSecondaryText: string;
  };
  programsContent: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    trustBannerBadge: string;
    trustBannerTitle: string;
    trustBannerDescription: string;
    trustPills: string[];
  };
  galleryContent: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    fieldSectionLabel: string;
    fieldSectionTitle: string;
    videoSectionLabel: string;
    videoSectionTitle: string;
    videoWatchAllLabel: string;
    ctaBadge: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButtonText: string;
  };
  donateContent: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImageUrl: string;
    heroImagePublicId?: string;
    heroImpactLabel: string;
    heroImpactValue: string;
    heroTrustBadges: Array<{ icon: string; label: string }>;
    amountSectionTitle: string;
    amountSectionSubtitle: string;
    amountPresets: Array<{
      amount: number;
      label: string;
      popular?: boolean;
    }>;
    purposeSectionTitle: string;
    purposeSectionSubtitle: string;
    purposes: Array<{
      name: string;
      icon: string;
    }>;
    donorSectionTitle: string;
    donorSectionSubtitle: string;
    razorpayTitle: string;
    qrSectionTitle: string;
    qrSectionSubtitle: string;
    bankSectionTitle: string;
    auditSectionLabel: string;
    auditSectionTitle: string;
    auditSectionDescription: string;
    auditCards: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };
  termsContent: {
    badge: string;
    title: string;
    lastUpdated: string;
    intro: string;
    sections: Array<{
      heading: string;
      body: string;
    }>;
  };
  privacyContent: {
    badge: string;
    title: string;
    lastUpdated: string;
    intro: string;
    sections: Array<{
      heading: string;
      body: string;
    }>;
  };
  updatedAt?: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    siteName: { type: String, required: true },
    siteTagline: { type: String, required: true },
    establishedYear: { type: String, required: true },
    helpline1: { type: String, required: true },
    helpline2: { type: String, required: true },
    helplineCardTitle: { type: String, default: "24/7 Rescue Helpline" },
    helplineCardDescription: {
      type: String,
      default:
        "Spot someone in distress, homeless, or mentally unwell? Call our mobile rescue team immediately.",
    },
    helplineRegionLabel: { type: String, default: "Gujarat" },
    whatsappNumber: { type: String, required: true },
    instagramHandle: { type: String, required: true },
    instagramUrl: { type: String, required: true },
    instagramPostsCount: { type: String, default: "740+" },
    instagramFollowersCount: { type: String, default: "11.4K+" },
    instagramBio: {
      type: String,
      default:
        "“Work from humanity … Help for mentally disturbed & homeless person.”",
    },
    linktreeUrl: { type: String, required: true },
    address: { type: String, required: true },
    footerDescription: {
      type: String,
      default:
        "Dedicated to rescuing, sheltering, and rehabilitating homeless and mentally distressed individuals across Gujarat with dignity and selfless seva.",
    },
    footer80GBadge: {
      type: String,
      default: "80G Tax Exemption Certified",
    },
    footerRightTagline: {
      type: String,
      default: "Rooted in Seva & Compassion",
    },
    upiId: { type: String, required: true },
    upiPayeeName: { type: String, required: true },
    upiQrImageUrl: { type: String, default: "" },
    upiQrImagePublicId: { type: String, default: "" },
    bankAccountName: { type: String, required: true },
    bankAccountNumber: { type: String, required: true },
    bankIfsc: { type: String, required: true },
    bankBranch: { type: String, required: true },
    trustRegNo: { type: String, default: "" },
    trust80GNo: { type: String, default: "" },
    trust12ANo: { type: String, default: "" },
    trustPan: { type: String, default: "" },
    directProgramSpendPercent: { type: Number, default: 94 },
    auditFiscalYear: { type: String, default: "FY 2024–25" },
    homeContent: { type: Schema.Types.Mixed, required: true },
    aboutContent: { type: Schema.Types.Mixed, required: true },
    programsContent: { type: Schema.Types.Mixed, required: true },
    galleryContent: { type: Schema.Types.Mixed, required: true },
    donateContent: { type: Schema.Types.Mixed, required: true },
    termsContent: { type: Schema.Types.Mixed, required: true },
    privacyContent: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
