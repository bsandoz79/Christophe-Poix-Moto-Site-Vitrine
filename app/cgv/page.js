import Container from "@/components/ui/Container";
import { business } from "@/data/business";

export const metadata = {
  title: "Conditions générales de vente",
  description: `Conditions générales de vente des prestations de ${business.name}.`,
  robots: { index: false, follow: true },
};

export default function CgvPage() {
  return (
    <Container className="flex flex-col gap-6 py-20 text-slate-300">
      <h1 className="font-heading text-3xl font-bold text-white">Conditions générales de vente</h1>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 1 — Objet</h2>
        <p>
          Les présentes conditions générales de vente (CGV) régissent les prestations de réparation,
          d&apos;entretien et de dépannage de motos réalisées à domicile par {business.founder}
          ({business.name}), dans un rayon de {business.serviceRadiusKm} km autour d&apos;{business.address.city}.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 2 — Devis</h2>
        <p>
          Chaque intervention fait l&apos;objet d&apos;un devis établi après diagnostic, avant toute
          réalisation de travaux. Le devis est communiqué au client par téléphone, email ou sur place. Il
          n&apos;engage le client qu&apos;après acceptation expresse.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 3 — Déplacement</h2>
        <p>
          Les interventions sont réalisées au domicile du client ou à l&apos;adresse indiquée lors de la
          prise de rendez-vous, dans la zone d&apos;intervention définie. Un rendez-vous est fixé d&apos;un
          commun accord.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 4 — Paiement</h2>
        <p>
          Le règlement s&apos;effectue à l&apos;issue de la prestation, selon les moyens de paiement
          acceptés communiqués au moment du devis. [MODALITÉS DE PAIEMENT À COMPLÉTER]
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 5 — Garantie</h2>
        <p>
          Les pièces posées et les interventions réalisées bénéficient d&apos;une garantie dont les
          modalités sont précisées sur le devis ou la facture. [DURÉE ET CONDITIONS DE GARANTIE À
          COMPLÉTER]
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 6 — Annulation</h2>
        <p>
          Toute annulation ou report de rendez-vous doit être signalé dans un délai raisonnable avant la
          date prévue. [CONDITIONS D&apos;ANNULATION À COMPLÉTER]
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Article 7 — Litiges</h2>
        <p>
          En cas de litige, une solution amiable sera recherchée en priorité. À défaut, les tribunaux
          compétents seront ceux du ressort du siège de {business.name}.
        </p>
      </section>
    </Container>
  );
}
