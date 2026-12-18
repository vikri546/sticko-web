import fs from "node:fs";
import path from "node:path";
import { ScrollProgressBar } from "@/src/components/motion/ScrollProgressBar";
import { Header } from "@/src/components/Header";
import { HeroSection } from "@/src/components/HeroSection";
import { FormatStudioSection } from "@/src/components/FormatStudioSection";
import { StickerGallerySection } from "@/src/components/StickerGallerySection";
import { EcosystemSwitcherSection } from "@/src/components/EcosystemSwitcherSection";
import { FaqSection } from "@/src/components/FaqSection";
import { ClosingFooter } from "@/src/components/ClosingFooter";
import { getCreatorLinks } from "@/src/lib/creator-links";

const hasShowreelVideo = fs.existsSync(
  path.join(process.cwd(), "public/media/sticko-showreel-1x1.mp4")
);

export default function HomePage() {
  const creatorLinks = getCreatorLinks();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FormatStudioSection />
        <StickerGallerySection />
        <EcosystemSwitcherSection hasShowreelVideo={hasShowreelVideo} />
        <FaqSection />
      </main>
      <ClosingFooter creatorLinks={creatorLinks} />
    </div>
  );
}
