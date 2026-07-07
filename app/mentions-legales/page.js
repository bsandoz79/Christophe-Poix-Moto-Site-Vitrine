import Container from "@/components/ui/Container";
import { business } from "@/data/business";

export const metadata = {
  title: "Mentions légales",
  description: `Mentions légales du site de ${business.name}.`,
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <Container className="flex flex-col gap-6 py-20 text-slate-300">
      <h1 className="font-heading text-3xl font-bold text-white">Mentions légales</h1>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Éditeur du site</h2>
        <p>
          {business.name} — {business.founder}
          <br />
          Statut juridique : [STATUT JURIDIQUE À COMPLÉTER — ex. Micro-entrepreneur]
          <br />
          SIRET : [NUMÉRO SIRET À COMPLÉTER]
          <br />
          Adresse : {business.address.street}, {business.address.postalCode} {business.address.city}
          <br />
          Téléphone : {business.phone}
          <br />
          Email : {business.email}
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Directeur de la publication</h2>
        <p>{business.founder}</p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Hébergement</h2>
        <p>
          [NOM DE L&apos;HÉBERGEUR À COMPLÉTER]
          <br />
          [ADRESSE DE L&apos;HÉBERGEUR À COMPLÉTER]
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Conception du site</h2>
        <p>
          Site conçu et développé par {business.creator.name}.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, images, logo) est la propriété de{" "}
          {business.name}, sauf mention contraire. Toute reproduction sans autorisation préalable est
          interdite.
        </p>
      </section>
    </Container>
  );
}
