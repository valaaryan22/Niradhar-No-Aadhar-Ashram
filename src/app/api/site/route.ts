import { NextResponse } from "next/server";
import {
  getSiteSettingsData,
  getProgramsData,
  getGalleryData,
  getVideoStoriesData,
  getTeamMembersData,
  getTestimonialsData,
} from "@/lib/data";

export async function GET() {
  const [settings, programs, gallery, videoStories, teamMembers, testimonials] =
    await Promise.all([
      getSiteSettingsData(),
      getProgramsData(),
      getGalleryData(),
      getVideoStoriesData(),
      getTeamMembersData(),
      getTestimonialsData(),
    ]);

  return NextResponse.json({
    settings,
    programs,
    gallery,
    videoStories,
    teamMembers,
    testimonials,
  });
}
