import { business } from "@/data/business";

export default function sitemap() {
  const routes = ["", "/mentions-legales", "/politique-confidentialite", "/cgv"];

  return routes.map((route) => ({
    url: `${business.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.3,
  }));
}
