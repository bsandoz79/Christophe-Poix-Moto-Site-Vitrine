import { business } from "@/data/business";

const dayMap = {
  Lundi: "Monday",
  Mardi: "Tuesday",
  Mercredi: "Wednesday",
  Jeudi: "Thursday",
  Vendredi: "Friday",
  Samedi: "Saturday",
  Dimanche: "Sunday",
};

export function buildLocalBusinessSchema() {
  const openingHoursSpecification = business.hours
    .filter((h) => h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayMap[h.day],
      opens: h.open,
      closes: h.close,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: business.name,
    description:
      "Réparation, entretien et dépannage de moto à domicile à Amiens et dans un rayon de " +
      business.serviceRadiusKm +
      " km.",
    url: business.siteUrl,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: business.coordinates.lat,
        longitude: business.coordinates.lng,
      },
      geoRadius: business.serviceRadiusKm * 1000,
    },
    openingHoursSpecification,
    sameAs: [business.facebook],
    founder: {
      "@type": "Person",
      name: business.founder,
    },
  };
}
