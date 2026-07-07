import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { business } from "@/data/business";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink-950 py-20">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          eyebrow="Contact"
          title="Une moto à réparer ? Parlons-en."
          description="Appelez directement ou envoyez un mail avec le modèle de votre moto et la panne constatée : vous recevrez un devis sans engagement."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={business.phoneHref}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-ink-900 p-8 text-center transition-colors hover:border-ember-500/40"
          >
            <Phone size={24} className="text-ember-500" aria-hidden="true" />
            <span className="font-heading text-lg font-semibold text-white">Téléphone</span>
            <span className="text-sm text-slate-300">{business.phone}</span>
          </a>

          <a
            href={`mailto:${business.email}`}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-ink-900 p-8 text-center transition-colors hover:border-ember-500/40"
          >
            <Mail size={24} className="text-ember-500" aria-hidden="true" />
            <span className="font-heading text-lg font-semibold text-white">Email</span>
            <span className="text-sm text-slate-300">{business.email}</span>
          </a>

          <a
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-ink-900 p-8 text-center transition-colors hover:border-ember-500/40"
          >
            <Facebook size={24} className="text-ember-500" aria-hidden="true" />
            <span className="font-heading text-lg font-semibold text-white">Facebook</span>
            <span className="text-sm text-slate-300">Poix Motos</span>
          </a>

          <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-ink-900 p-8 text-center">
            <MapPin size={24} className="text-ember-500" aria-hidden="true" />
            <span className="font-heading text-lg font-semibold text-white">Zone</span>
            <span className="text-sm text-slate-300">
              {business.address.city} · {business.serviceRadiusKm} km alentour
            </span>
          </div>
        </div>

        <Button href={business.phoneHref} className="mt-2">
          <Phone size={18} aria-hidden="true" />
          Appeler maintenant
        </Button>
      </Container>
    </section>
  );
}
