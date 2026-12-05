import { connectDB } from "./mongodb";
import { SiteSettings, type ISiteSettings } from "@/models/SiteSettings";
import { Program, type IProgram } from "@/models/Program";
import { GalleryItem, type IGalleryItem } from "@/models/GalleryItem";
import {
  VideoStory,
  TeamMember,
  Testimonial,
  type IVideoStory,
  type ITeamMember,
  type ITestimonial,
} from "@/models/Community";
import {
  getDefaultSiteSettings,
  getDefaultPrograms,
  getDefaultGalleryItems,
  getDefaultVideoStories,
  getDefaultTeamMembers,
  getDefaultTestimonials,
} from "./default-data";

function serialize<T>(doc: T): T {
  return JSON.parse(JSON.stringify(doc));
}

function mergeSettings(
  defaults: ISiteSettings,
  stored: Partial<ISiteSettings>
): ISiteSettings {
  return {
    ...defaults,
    ...stored,
    homeContent: { ...defaults.homeContent, ...(stored.homeContent || {}) },
    aboutContent: { ...defaults.aboutContent, ...(stored.aboutContent || {}) },
    programsContent: {
      ...defaults.programsContent,
      ...(stored.programsContent || {}),
    },
    galleryContent: {
      ...defaults.galleryContent,
      ...(stored.galleryContent || {}),
    },
    donateContent: {
      ...defaults.donateContent,
      ...(stored.donateContent || {}),
    },
    termsContent: {
      ...defaults.termsContent,
      ...(stored.termsContent || {}),
    },
    privacyContent: {
      ...defaults.privacyContent,
      ...(stored.privacyContent || {}),
    },
  };
}

export async function ensureSeeded(): Promise<boolean> {
  const conn = await connectDB();
  if (!conn) return false;

  try {
    const existingSettings = await SiteSettings.findOne({ key: "default" }).lean();
    if (!existingSettings) {
      await SiteSettings.create(getDefaultSiteSettings());
    }

    const programCount = await Program.countDocuments();
    if (programCount === 0) {
      await Program.insertMany(getDefaultPrograms());
    }

    const galleryCount = await GalleryItem.countDocuments();
    if (galleryCount === 0) {
      await GalleryItem.insertMany(getDefaultGalleryItems());
    }

    const videoCount = await VideoStory.countDocuments();
    if (videoCount === 0) {
      await VideoStory.insertMany(getDefaultVideoStories());
    }

    const teamCount = await TeamMember.countDocuments();
    if (teamCount === 0) {
      await TeamMember.insertMany(getDefaultTeamMembers());
    }

    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      await Testimonial.insertMany(getDefaultTestimonials());
    }

    return true;
  } catch (err) {
    console.error("Seed check error:", err);
    return false;
  }
}

export async function getSiteSettingsData(): Promise<ISiteSettings> {
  const fallback = getDefaultSiteSettings();
  const conn = await connectDB();
  if (!conn) return fallback;

  try {
    await ensureSeeded();
    const doc = await SiteSettings.findOne({ key: "default" }).lean();
    if (!doc) return fallback;
    return mergeSettings(fallback, serialize(doc as Partial<ISiteSettings>));
  } catch (err) {
    console.error("getSiteSettingsData error:", err);
    return fallback;
  }
}

export async function getProgramsData(opts?: {
  featuredOnly?: boolean;
  includeInactive?: boolean;
}): Promise<IProgram[]> {
  const fallback = getDefaultPrograms();
  const conn = await connectDB();
  if (!conn) {
    return opts?.featuredOnly
      ? fallback.filter((p) => p.isFeaturedOnHome)
      : fallback;
  }

  try {
    await ensureSeeded();
    const filter: Record<string, unknown> = {};
    if (!opts?.includeInactive) filter.isActive = true;
    if (opts?.featuredOnly) filter.isFeaturedOnHome = true;

    const docs = await Program.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    return serialize(docs as IProgram[]);
  } catch (err) {
    console.error("getProgramsData error:", err);
    return opts?.featuredOnly
      ? fallback.filter((p) => p.isFeaturedOnHome)
      : fallback;
  }
}

export async function getGalleryData(opts?: {
  featuredOnly?: boolean;
  includeInactive?: boolean;
}): Promise<IGalleryItem[]> {
  const fallback = getDefaultGalleryItems();
  const conn = await connectDB();
  if (!conn) {
    return opts?.featuredOnly
      ? fallback.filter((g) => g.isFeaturedOnHome)
      : fallback;
  }

  try {
    await ensureSeeded();
    const filter: Record<string, unknown> = {};
    if (!opts?.includeInactive) filter.isActive = true;
    if (opts?.featuredOnly) filter.isFeaturedOnHome = true;

    const docs = await GalleryItem.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return serialize(docs as IGalleryItem[]);
  } catch (err) {
    console.error("getGalleryData error:", err);
    return opts?.featuredOnly
      ? fallback.filter((g) => g.isFeaturedOnHome)
      : fallback;
  }
}

export async function getVideoStoriesData(
  includeInactive = false
): Promise<IVideoStory[]> {
  const fallback = getDefaultVideoStories();
  const conn = await connectDB();
  if (!conn) return fallback;

  try {
    await ensureSeeded();
    const filter = includeInactive ? {} : { isActive: true };
    const docs = await VideoStory.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return serialize(docs as IVideoStory[]);
  } catch (err) {
    console.error("getVideoStoriesData error:", err);
    return fallback;
  }
}

export async function getTeamMembersData(
  includeInactive = false
): Promise<ITeamMember[]> {
  const fallback = getDefaultTeamMembers();
  const conn = await connectDB();
  if (!conn) return fallback;

  try {
    await ensureSeeded();
    const filter = includeInactive ? {} : { isActive: true };
    const docs = await TeamMember.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return serialize(docs as ITeamMember[]);
  } catch (err) {
    console.error("getTeamMembersData error:", err);
    return fallback;
  }
}

export async function getTestimonialsData(
  includeInactive = false
): Promise<ITestimonial[]> {
  const fallback = getDefaultTestimonials();
  const conn = await connectDB();
  if (!conn) return fallback;

  try {
    await ensureSeeded();
    const filter = includeInactive ? {} : { isActive: true };
    const docs = await Testimonial.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return serialize(docs as ITestimonial[]);
  } catch (err) {
    console.error("getTestimonialsData error:", err);
    return fallback;
  }
}
