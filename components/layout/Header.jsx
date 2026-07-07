"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { business } from "@/data/business";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#galerie", label: "Galerie" },
  { href: "#zone-intervention", label: "Zone d'intervention" },
  { href: "#horaires", label: "Horaires" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="font-heading text-xl font-bold text-white" aria-label={`${business.name} - Accueil`}>
          Christophe Poix <span className="text-ember-500">Moto</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={business.phoneHref} aria-label={`Appeler ${business.name}`}>
            <Phone size={16} aria-hidden="true" />
            {business.phone}
          </Button>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-white/5 bg-ink-950 md:hidden">
          <Container className="flex flex-col gap-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-slate-200"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button href={business.phoneHref} className="mt-2 w-full">
              <Phone size={16} aria-hidden="true" />
              {business.phone}
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
