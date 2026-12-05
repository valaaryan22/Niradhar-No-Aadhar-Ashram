import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GalleryClient } from "@/components/GalleryClient";
import {
  getGalleryData,
  getSiteSettingsData,
  getVideoStoriesData,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const [settings, galleryItems, videoStories] = await Promise.all([
    getSiteSettingsData(),
    getGalleryData(),
    getVideoStoriesData(),
  ]);

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <GalleryClient
          items={galleryItems}
          videos={videoStories}
          settings={settings}
        />
      </main>
      <Footer settings={settings} />
    </>
  );
}
