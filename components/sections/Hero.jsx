import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { business } from "@/data/business";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 bg-grid-fade pt-16">
      <Container className="grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ember-400">
            <MapPin size={14} aria-hidden="true" />
            Amiens &amp; alentours ({business.serviceRadiusKm} km)
          </span>

          <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Le mécanicien moto qui{" "}
            <span className="text-ember-500">se déplace chez vous</span>
          </h1>

          <p className="max-w-xl text-lg text-slate-300">
            {business.founder} répare et entretient votre moto directement à domicile,
            à Amiens et dans un rayon de {business.serviceRadiusKm} km. Simple, rapide,
            sans immobiliser votre véhicule chez un garagiste.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href={business.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {business.phone}
            </Button>
            <Button href={`mailto:${business.email}`} variant="outline">
              <Mail size={18} aria-hidden="true" />
              Demander un devis
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/40">
          <Image
            src="/images/hero/photo-principale.jpg"
            alt="Camionnette d'intervention Christophe Poix Moto, réparation de moto à domicile"
            fill
            priority
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
