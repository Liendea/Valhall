import { GenericSection } from "@/sections/GenericSection/GenericSection";
import { Hero } from "@/sections/Hero/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <GenericSection
        sectionTitle="Generic Section"
        sectionSubtitle="This is a generic section"
      />
    </main>
  );
}
