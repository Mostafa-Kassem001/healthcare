import { HomeClients, HomeEcosystem, HomeEngagement, HomeHero, HomeMetrics, HomePlatformIntro } from "@/components/sections/home";
import { SuiteTabs } from "@/components/sections/SuiteTabs";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { HOME } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeClients />
      <HomePlatformIntro />
      <HomeEcosystem />
      <SuiteTabs />
      <HomeEngagement />
      <HomeMetrics />
      <Testimonials title={HOME.testimonials.title} items={HOME.testimonials.items} />
      <CtaBand />
    </>
  );
}
