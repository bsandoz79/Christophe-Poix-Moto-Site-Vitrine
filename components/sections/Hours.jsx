import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

export default function Hours() {
  return (
    <section id="horaires" className="bg-ink-900 py-20">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading eyebrow="Disponibilités" title="Horaires d'intervention" />

        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/5">
          {business.hours.map((slot, index) => (
            <div
              key={slot.day}
              className={`flex items-center justify-between px-6 py-4 text-sm ${
                index % 2 === 0 ? "bg-ink-800" : "bg-ink-900"
              }`}
            >
              <span className="font-medium text-white">{slot.day}</span>
              <span className={slot.open ? "text-slate-300" : "text-slate-500"}>
                {slot.open ? `${slot.open} – ${slot.close}` : "Fermé"}
              </span>
            </div>
          ))}
        </div>

        <p className="max-w-xl text-center text-sm text-slate-400">{business.hoursNote}</p>
      </Container>
    </section>
  );
}
