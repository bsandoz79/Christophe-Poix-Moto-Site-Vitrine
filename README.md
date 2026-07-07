# Christophe Poix Moto — Site vitrine

Site vitrine Next.js (App Router) pour Christophe Poix Moto, réparation et
entretien de moto à domicile à Amiens et dans un rayon de 50 km.

Site conçu et développé par **Sandoz Baptiste**.

## Stack

- Next.js 14 (App Router, JavaScript)
- Tailwind CSS
- Leaflet / react-leaflet (carte de la zone d'intervention)
- lucide-react (icônes)

## Lancer le projet

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:3000

## Structure

```
app/                     Routes (App Router)
  layout.js              Layout racine, polices, metadata SEO, JSON-LD
  page.js                Page d'accueil (assemble les sections)
  sitemap.js             Sitemap généré automatiquement
  robots.js              robots.txt généré automatiquement
  mentions-legales/      Page mentions légales
  politique-confidentialite/  Page politique de confidentialité (RGPD)
  cgv/                   Page conditions générales de vente

components/
  layout/                Header, Footer
  sections/              Sections de la page d'accueil (Hero, Services...)
  ui/                     Composants réutilisables (Button, Container...)
  map/                    Carte Leaflet du rayon d'intervention (client only)

data/
  business.js            Source unique des informations de l'entreprise
                          (nom, téléphone, email, adresse, horaires, services...)

lib/
  schema.js               Génère le balisage JSON-LD (SEO / Google)

public/images/
  hero/                   Photo principale (photo-principale.jpg)
  gallery/                Galerie de réalisations (exemple-1.jpg à exemple-6.jpg)
```

Le dossier `raw-source-non-web/` (non versionné, voir `.gitignore`) contient des fichiers
sources qui ne sont pas destinés à être affichés sur le site (ex. carte de visite scannée,
utilisée uniquement pour récupérer les coordonnées de contact).

## Pour ajouter/remplacer des photos

1. Dépose la photo dans `public/images/hero/` (photo principale) ou `public/images/gallery/`
   (galerie de réalisations).
2. Mets à jour le chemin (et le texte alternatif `alt`) correspondant dans **`data/business.js`**
   (`gallery: [...]`) ou dans `components/sections/Hero.jsx` pour la photo principale.

## À compléter avant mise en ligne

Le contenu modifiable se trouve dans **`data/business.js`** (téléphone, email, adresse,
coordonnées GPS, horaires, services, communes desservies) :

- `coordinates` — latitude/longitude approximatives de Thézy-Glimont ; à affiner si besoin
  d'une précision parfaite sur la carte.
- `siteUrl` — nom de domaine une fois choisi (utilisé pour le SEO, le sitemap, les balises
  Open Graph).

Autres éléments à compléter :

- **Mentions légales** (`app/mentions-legales/page.js`) : statut juridique, SIRET, hébergeur.
- **CGV** (`app/cgv/page.js`) : modalités de paiement, garantie, conditions d'annulation.

## SEO

- Metadata (title, description, Open Graph, Twitter Card) définis dans `app/layout.js`
- Données structurées `AutoRepair` (schema.org) injectées via `lib/schema.js` pour
  favoriser l'apparition dans les résultats locaux Google (nom, adresse, horaires, zone
  de service)
- `sitemap.xml` et `robots.txt` générés automatiquement par Next.js
- Mots-clés ciblés : réparateur moto Amiens, garage moto Amiens, réparation moto à
  domicile, Christophe Poix

## Déploiement

Le site est prêt pour un déploiement sur Vercel (`vercel.com`) :

```bash
npm run build
```
