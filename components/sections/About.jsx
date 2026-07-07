import { ShieldCheck, Clock3, Bike } from "lucide-react";
import Container from "@/components/ui/Container";
import { business } from "@/data/business";

const points = [
  {
    icon: ShieldCheck,
    title: "Un professionnel de confiance",
    description:
      "Passionné de mécanique moto, " + business.founder + " intervient avec le même sérieux qu'en atelier.",
  },
  {
    icon: Clock3,
    title: "Un gain de temps réel",
    description:
      "Plus besoin de déposer votre moto : l'intervention se fait chez vous, sur votre créneau.",
  },
  {
    icon: Bike,
    title: "Toutes cylindrées",
    description:
      "Routière, trail, custom ou scooter : un diagnostic et une intervention adaptés à votre machine.",
  },
];

export default function About() {
  return (
    <section id="a-propos" className="bg-ink-900 py-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          {points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-ink-800 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ember-500/10 text-ember-400">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
