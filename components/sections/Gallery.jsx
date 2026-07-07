import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

export default function Gallery() {
  return (
    <section id="galerie" className="bg-ink-900 py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Réalisations"
          title="Un aperçu des interventions"
          description="Quelques exemples d'interventions réalisées sur route ou en atelier mobile."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {business.gallery.map((item) => (
            <div
              key={item.src}
              className="relative aspect-square overflow-hidden rounded-2xl border border-white/5 bg-ink-800"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
