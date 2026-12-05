import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProgramsClient } from "@/components/ProgramsClient";
import { getProgramsData, getSiteSettingsData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const [settings, programs] = await Promise.all([
    getSiteSettingsData(),
    getProgramsData(),
  ]);

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <ProgramsClient programs={programs} settings={settings} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
