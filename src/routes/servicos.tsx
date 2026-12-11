import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/imperio/section-page";
import { brand } from "@/lib/imperio";
export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços | Império Digital" },
      { name: "description", content: brand.description },
      { property: "og:title", content: "Serviços | Império Digital" },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});
