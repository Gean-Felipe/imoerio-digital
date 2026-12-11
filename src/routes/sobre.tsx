import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/imperio/section-page";
import { brand } from "@/lib/imperio";
export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre | Império Digital" },
      { name: "description", content: brand.description },
      { property: "og:title", content: "Sobre | Império Digital" },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
