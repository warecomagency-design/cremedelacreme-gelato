import { LeadProvider } from "@/components/lead";
import { SpoonCursor } from "@/components/spoon-cursor";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { DripBand } from "@/components/drip-band";
import { Flavours } from "@/components/flavours";
import { Lanes } from "@/components/lanes";
import { Craft } from "@/components/craft";
import { Film } from "@/components/film";
import { Moments } from "@/components/moments";
import { Partners } from "@/components/partners";
import { Gallery } from "@/components/gallery";
import { Visit } from "@/components/visit";
import { Closer } from "@/components/closer";

export default function Home() {
  return (
    <LeadProvider>
      <SpoonCursor />
      <Navbar />
      <main>
        <Hero />
        <DripBand />
        <Flavours />
        <Lanes />
        <Craft />
        <Film />
        <Moments />
        <Partners />
        <Gallery />
        <Visit />
        <Closer />
      </main>
    </LeadProvider>
  );
}
