import { getRouteApi } from "@tanstack/react-router";
import { Studio } from "./studio";
import { safeCategory } from "@/lib/imperio";
export function AboutPage() {
  return <Studio view="sobre" category="Todos" onCategory={() => {}} />;
}
export function ServicesPage() {
  return <Studio view="servicos" category="Todos" onCategory={() => {}} />;
}
export function ContactPage() {
  return <Studio view="contato" category="Todos" onCategory={() => {}} />;
}
export function PortfolioPage() {
  const api = getRouteApi("/portfolio");
  const search = api.useSearch();
  const navigate = api.useNavigate();
  return (
    <Studio
      view="portfolio"
      category={safeCategory(search.categoria)}
      onCategory={(value) => {
        void navigate({
          search: value === "Todos" ? {} : { categoria: value },
          replace: true,
          resetScroll: false,
        });
      }}
    />
  );
}
