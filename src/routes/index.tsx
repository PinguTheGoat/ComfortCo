import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GarmentShowcaseStage } from "@/components/sections/GarmentShowcaseStage";
import { AtelierTicker } from "@/components/sections/AtelierTicker";
import { CuratedWardrobeSection } from "@/components/sections/CuratedWardrobeSection";
import { CategoryDirectorySection } from "@/components/sections/CategoryDirectorySection";
import { AtelierProofSection } from "@/components/sections/AtelierProofSection";
import { JournalPreviewSection } from "@/components/sections/JournalPreviewSection";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      { title: "ComfortCo. — Organic Cotton Essentials" },
      {
        name: "description",
        content:
          "Eight permanent silhouettes knitted and tailored from GOTS-certified organic cotton in northern Portugal. No logos. No seasons.",
      },
      { property: "og:title", content: "ComfortCo. — Organic Cotton Essentials" },
      {
        property: "og:description",
        content:
          "GOTS-certified organic cotton garments designed in Stockholm and crafted in small batches in Guimarães, Portugal.",
      },
    ],
  }),
});

function IndexPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GarmentShowcaseStage />
        <AtelierTicker />
        <CuratedWardrobeSection />
        <CategoryDirectorySection />
        <AtelierProofSection />
        <JournalPreviewSection />
      </main>
      <SiteFooter />
    </div>
  );
}
