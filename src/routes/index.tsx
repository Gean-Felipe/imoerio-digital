import { createFileRoute } from "@tanstack/react-router";
import { Studio } from "@/components/imperio/studio";
import { brand, safeCategory } from "@/lib/imperio";
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } =>
    typeof search["categoria"] === "string" ? { categoria: search["categoria"] } : {},
  head: () => ({
    meta: [
      { title: "Império Digital | Design, Identidade Visual e Marketing Digital" },
      { name: "description", content: brand.description },
      { property: "og:title", content: "Império Digital | Ideias que movem marcas." },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <Studio
      category={safeCategory(search.categoria)}
      onCategory={(value) => {
        void navigate({
          search: value === "Todos" ? {} : { categoria: value },
          hash: "portfolio",
          replace: true,
          resetScroll: false,
        });
      }}
    />
  );
}
