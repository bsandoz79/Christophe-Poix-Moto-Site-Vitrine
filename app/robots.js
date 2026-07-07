import { business } from "@/data/business";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${business.siteUrl}/sitemap.xml`,
  };
}
