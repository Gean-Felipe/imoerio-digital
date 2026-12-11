import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/imperio/section-page";
import { brand } from "@/lib/imperio";
export const Route = createFileRoute("/portfolio")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } =>
    typeof search["categoria"] === "string" ? { categoria: search["categoria"] } : {},
  head: () => ({
    meta: [
      { title: "Portfólio | Império Digital" },
      { name: "description", content: brand.description },
      { property: "og:title", content: "Portfólio | Império Digital" },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
