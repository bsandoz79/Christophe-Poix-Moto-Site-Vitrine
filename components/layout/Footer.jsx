import Link from "next/link";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import Container from "@/components/ui/Container";
import { business } from "@/data/business";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-bold text-white">
            Christophe Poix <span className="text-ember-500">Moto</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-slate-400">
            Réparation et entretien de moto à domicile à Amiens et dans un rayon de{" "}
            {business.serviceRadiusKm} km.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-slate-300">
          <p className="font-semibold text-white">Contact</p>
          <a href={business.phoneHref} className="flex items-center gap-2 hover:text-ember-400">
            <Phone size={16} aria-hidden="true" /> {business.phone}
          </a>
          <a href={`mailto:${business.email}`} className="flex items-center gap-2 hover:text-ember-400">
            <Mail size={16} aria-hidden="true" /> {business.email}
          </a>
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              Intervention à domicile — {business.address.city} et alentours ({business.serviceRadiusKm} km)
            </span>
          </p>
          <a
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-ember-400"
            aria-label={`Page Facebook de ${business.name}`}
          >
            <Facebook size={16} aria-hidden="true" /> Facebook
          </a>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="font-semibold text-white">Informations légales</p>
          <Link href="/mentions-legales" className="text-slate-300 hover:text-ember-400">
            Mentions légales
          </Link>
          <Link href="/politique-confidentialite" className="text-slate-300 hover:text-ember-400">
            Politique de confidentialité
          </Link>
          <Link href="/cgv" className="text-slate-300 hover:text-ember-400">
            Conditions générales de vente
          </Link>
        </div>
      </Container>

      <div className="border-t border-white/5 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {business.name}. Tous droits réservés.
          </p>
          <p>
            Site réalisé par <span className="text-slate-300">{business.creator.name}</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
