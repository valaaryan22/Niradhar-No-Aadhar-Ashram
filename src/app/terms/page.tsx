import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalPageView } from "@/components/LegalPageView";
import { getSiteSettingsData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const settings = await getSiteSettingsData();

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <LegalPageView
          settings={settings}
          doc={settings.termsContent}
          alternateHref="/privacy"
          alternateLabel="Privacy Policy"
        />
      </main>
      <Footer settings={settings} />
    </>
  );
}
