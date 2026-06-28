import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import CollectionGrid from "@/components/collection/CollectionGrid";
import { getAllPieces, colorFamilies } from "@/lib/content/pieces";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "A small, curated wardrobe of one-of-one handwoven Banarasi silks — each with a name, a region, and a meaning. Acquired by private viewing.",
};

export default function CollectionPage() {
  const pieces = getAllPieces();

  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title={
          <>
            A few weaves,
            <br />
            each one a story
          </>
        }
        intro="We keep the collection deliberately small. Every piece is one of one — woven by hand in Varanasi, named for what it carries, and shown only by appointment."
      />

      <Section register="vault" className="pb-section">
        <CollectionGrid pieces={pieces} families={colorFamilies} />
      </Section>
    </>
  );
}
