// Source unique des informations de l'entreprise.
// Modifie uniquement ce fichier pour mettre à jour les infos affichées sur tout le site.

export const business = {
  name: "Christophe Poix Moto",
  shortName: "Christophe Poix Moto",
  tagline: "Réparation de moto à domicile",
  founder: "Christophe Poix",

  // --- Coordonnées de contact ---
  phone: "06 28 73 22 35",
  phoneHref: "tel:+33628732235",
  email: "madoga@laposte.net",
  facebook: "https://www.facebook.com/poixmotos/?locale=fr_FR",

  // --- Adresse de base (utilisée pour le centre du rayon d'intervention) ---
  address: {
    street: "4 Rue Cadet",
    city: "Thézy-Glimont",
    postalCode: "80440",
    region: "Hauts-de-France",
    country: "FR",
  },

  // Coordonnées GPS approximatives de Thézy-Glimont — à affiner si besoin d'une précision parfaite
  coordinates: {
    lat: 49.7989,
    lng: 2.3942,
  },

  serviceRadiusKm: 50,

  serviceAreaCities: [
    "Amiens",
    "Abbeville",
    "Albert",
    "Doullens",
    "Montdidier",
    "Péronne",
    "Corbie",
    "Villers-Bocage",
    "Poix-de-Picardie",
    "Ailly-sur-Noye",
    "Flixecourt",
    "Moreuil",
  ],

  // --- Horaires (format 24h, null = fermé) ---
  hours: [
    { day: "Lundi", open: "09:00", close: "18:30" },
    { day: "Mardi", open: "09:00", close: "18:30" },
    { day: "Mercredi", open: "09:00", close: "18:30" },
    { day: "Jeudi", open: "09:00", close: "18:30" },
    { day: "Vendredi", open: "09:00", close: "18:30" },
    { day: "Samedi", open: "09:00", close: "13:00" },
    { day: "Dimanche", open: null, close: null },
  ],

  hoursNote: "Intervention à domicile sur rendez-vous, y compris en dehors de ces créneaux selon disponibilité.",

  services: [
    {
      title: "Entretien courant",
      description:
        "Vidange, filtres, chaîne, niveaux : l'entretien régulier pour garder votre moto fiable et sûre.",
      icon: "wrench",
    },
    {
      title: "Diagnostic panne",
      description:
        "Recherche de panne électrique ou mécanique directement chez vous, avec le matériel adapté.",
      icon: "search",
    },
    {
      title: "Freinage",
      description:
        "Contrôle, plaquettes, disques et purge du circuit de freins pour rouler en toute sécurité.",
      icon: "disc",
    },
    {
      title: "Pneumatiques",
      description:
        "Changement et équilibrage de pneus avant/arrière, conseils selon votre usage (route, mixte).",
      icon: "circle-dot",
    },
    {
      title: "Révision complète",
      description:
        "Contrôle multi-points avant un long trajet, une saison ou un contrôle technique.",
      icon: "clipboard-check",
    },
    {
      title: "Dépannage à domicile",
      description:
        "Moto qui ne démarre plus, batterie à plat, panne immobilisante : intervention rapide sur place.",
      icon: "map-pin",
    },
  ],

  gallery: [
    { src: "/images/gallery/exemple-1.jpg", alt: "Changement de pneu et chaîne sur une moto sportive" },
    { src: "/images/gallery/exemple-2.jpg", alt: "Réparation moteur et durites sur une moto" },
    { src: "/images/gallery/exemple-3.jpg", alt: "Entretien moteur et vase d'expansion sur une moto" },
    { src: "/images/gallery/exemple-4.jpg", alt: "Intervention à domicile sur une moto avec la camionnette Poix Motos" },
    { src: "/images/gallery/exemple-5.jpg", alt: "Moto après entretien complet" },
    { src: "/images/gallery/exemple-6.jpg", alt: "Révision moteur complète, vilebrequin et boîte de vitesses" },
  ],

  siteUrl: "https://christophe-poix-moto.fr", // [DOMAINE À COMPLÉTER] une fois le nom de domaine choisi

  creator: {
    name: "Sandoz Baptiste",
  },
};
