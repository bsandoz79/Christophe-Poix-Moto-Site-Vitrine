import { Wrench, Search, Disc, CircleDot, ClipboardCheck, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

const icons = {
  wrench: Wrench,
  search: Search,
  disc: Disc,
  "circle-dot": CircleDot,
  "clipboard-check": ClipboardCheck,
  "map-pin": MapPin,
};

export default function Services() {
  return (
    <section id="services" className="bg-ink-950 py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Prestations"
          title="Des interventions complètes, à domicile"
          description="Un devis personnalisé est établi après diagnostic, sans engagement. Aucun tarif fixe n'est affiché ici car chaque intervention dépend du modèle et de la panne."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {business.services.map((service) => {
            const Icon = icons[service.icon] ?? Wrench;
            return (
              <div
                key={service.title}
                className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-ink-900 p-6 transition-colors hover:border-ember-500/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-500/10 text-ember-400">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-sm text-slate-400">{service.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
