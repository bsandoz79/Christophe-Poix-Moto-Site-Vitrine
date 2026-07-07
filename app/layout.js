import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { business } from "@/data/business";
import { buildLocalBusinessSchema } from "@/lib/schema";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const heading = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading" });

export const metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} — Réparation de moto à domicile à Amiens`,
    template: `%s — ${business.name}`,
  },
  description:
    "Christophe Poix Moto répare et entretient votre moto à domicile à Amiens et dans un rayon de 50 km : entretien, diagnostic panne, freinage, pneus, dépannage.",
  keywords: [
    "réparateur moto Amiens",
    "garage moto Amiens",
    "réparation moto à domicile",
    "mécanicien moto Amiens",
    "Christophe Poix",
    "dépannage moto Amiens",
    "entretien moto à domicile",
  ],
  authors: [{ name: business.creator.name }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: business.siteUrl,
    siteName: business.name,
    title: `${business.name} — Réparation de moto à domicile à Amiens`,
    description:
      "Réparation, entretien et dépannage de moto directement chez vous, à Amiens et dans un rayon de 50 km.",
    images: ["/images/hero/placeholder-hero.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} — Réparation de moto à domicile à Amiens`,
    description: "Réparation et entretien de moto à domicile à Amiens et alentours.",
    images: ["/images/hero/placeholder-hero.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const schema = buildLocalBusinessSchema();

  return (
    <html lang="fr" className={`${body.variable} ${heading.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
