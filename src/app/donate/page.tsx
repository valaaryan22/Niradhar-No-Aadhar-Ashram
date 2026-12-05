import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DonateClient } from "@/components/DonateClient";
import { getSiteSettingsData } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string; purpose?: string }>;
}) {
  const [settings, params] = await Promise.all([
    getSiteSettingsData(),
    searchParams,
  ]);

  const initialAmount = params.amount ? Number(params.amount) : undefined;
  const initialPurpose = params.purpose || undefined;

  return (
    <>
      <Navbar settings={settings} />
      <main className="w-full pt-16 sm:pt-20 bg-surface flex-1">
        <DonateClient
          settings={settings}
          initialAmount={initialAmount}
          initialPurpose={initialPurpose}
        />
      </main>
      <Footer settings={settings} />
    </>
  );
}
