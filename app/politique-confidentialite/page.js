import Container from "@/components/ui/Container";
import { business } from "@/data/business";

export const metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité et protection des données du site de ${business.name}.`,
  robots: { index: false, follow: true },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <Container className="flex flex-col gap-6 py-20 text-slate-300">
      <h1 className="font-heading text-3xl font-bold text-white">Politique de confidentialité</h1>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Données collectées</h2>
        <p>
          Ce site est un site vitrine : il ne dispose d&apos;aucun formulaire d&apos;inscription ni
          d&apos;espace client. Les seules données transmises le sont volontairement par vous, lorsque
          vous nous contactez par téléphone ou par email (nom, numéro de téléphone, adresse email,
          informations relatives à votre véhicule).
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Utilisation des données</h2>
        <p>
          Les informations transmises par email ou téléphone sont utilisées uniquement pour répondre à
          votre demande de devis ou d&apos;intervention. Elles ne sont ni revendues, ni transmises à des
          tiers.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Cookies</h2>
        <p>
          Ce site n&apos;utilise pas de cookies de suivi ou publicitaires. [À COMPLÉTER si un outil de
          mesure d&apos;audience type Google Analytics ou Matomo est ajouté ultérieurement.]
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Vos droits</h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d&apos;un
          droit d&apos;accès, de rectification et de suppression des données vous concernant. Pour
          exercer ce droit, contactez-nous à l&apos;adresse : {business.email}.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="font-heading text-xl font-semibold text-white">Responsable du traitement</h2>
        <p>
          {business.founder} — {business.name}
        </p>
      </section>
    </Container>
  );
}
