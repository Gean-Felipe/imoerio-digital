import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/imperio/section-page";
import { brand } from "@/lib/imperio";
export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato | Império Digital" },
      { name: "description", content: brand.description },
      { property: "og:title", content: "Contato | Império Digital" },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
