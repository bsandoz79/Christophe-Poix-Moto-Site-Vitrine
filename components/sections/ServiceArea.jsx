import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MapWrapper from "@/components/map/MapWrapper";
import { business } from "@/data/business";

export default function ServiceArea() {
  return (
    <section id="zone-intervention" className="bg-ink-950 py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Zone d'intervention"
          title={`Un rayon de ${business.serviceRadiusKm} km autour d'${business.address.city}`}
          description="Le déplacement est inclus dans le secteur ci-dessous. Contactez-moi pour confirmer la disponibilité sur votre commune."
        />

        <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
          <div className="h-80 overflow-hidden rounded-3xl border border-white/10 md:h-full">
            <MapWrapper />
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-ink-900 p-8">
            <h3 className="font-heading text-xl font-semibold text-white">
              Communes desservies (exemples)
            </h3>
            <ul className="grid grid-cols-2 gap-3 text-sm text-slate-300">
              {business.serviceAreaCities.map((city) => (
                <li key={city} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-ember-500" aria-hidden="true" />
                  {city}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-slate-400">
              Vous ne voyez pas votre commune ? Elle est probablement couverte : contactez-moi pour vérifier.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
