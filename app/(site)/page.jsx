import Hero from "@/components/home/Hero";
import WhoIs from "@/components/home/WhoIs";
import SelectedEssays from "@/components/home/SelectedEssays";
import VenturesShowcase from "@/components/home/VenturesShowcase";
import WordsOnMarbleFeature from "@/components/home/WordsOnMarbleFeature";
import CTA from "@/components/home/CTA";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = pageMetadata({
  description: siteConfig.description,
  path: "",
});

// Home opens on the black hero, so the mobile browser chrome should too.
export const viewport = { themeColor: "#000000" };

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoIs />
      <VenturesShowcase />
      <SelectedEssays />
      <WordsOnMarbleFeature />
      <CTA
        tone="light"
        oneLine
        title="Let’s"
        accent="talk."
        body="Have a project in mind? Tell me what your team is working on. For speaking invitations or interviews, send the topic and your preferred date."
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "View speaker kit", href: "/speaking" }}
        showEmail={false}
      />
    </>
  );
}
