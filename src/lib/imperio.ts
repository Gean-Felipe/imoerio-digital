import confectionery from "@/assets/imperio-project-01.asset.json";
import personalized from "@/assets/imperio-project-02.asset.json";
export const brand = {
  name: "Império Digital",
  instagram: "https://www.instagram.com/imperio.digital_305/",
  handle: "@imperio.digital_305",
  whatsapp: "https://wa.me/5531998786967",
  description:
    "Design para redes sociais, identidade visual, banners e vídeos curtos. A Império Digital ajuda sua marca a se destacar no ambiente digital.",
};
export const categories = ["Todos", "Identidade visual", "Posts", "Banners", "Vídeos"] as const;
export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
};
// Only publish real client work supplied by the business.
export const projects: Project[] = [
  {
    id: "graca-doce",
    title: "Graça Doce Confeitaria",
    category: "Banners",
    image: confectionery.url,
    description:
      "Material publicitário para divulgação de produtos de confeitaria. Trabalho fornecido pela Império Digital.",
  },
  {
    id: "caca-personalizados",
    title: "Caca Personalizados",
    category: "Banners",
    image: personalized.url,
    description:
      "Material publicitário para divulgação de impressões e serviços personalizados. Trabalho fornecido pela Império Digital.",
  },
];
export function filterProjects(items: Project[], category: string) {
  return category === "Todos" ? items : items.filter((item) => item.category === category);
}
export function safeCategory(value?: string) {
  return categories.find((category) => category === value) ?? "Todos";
}
export const services = [
  {
    title: "Design para redes sociais",
    description:
      "Posts profissionais que valorizam sua marca e tornam sua comunicação mais atrativa.",
    tag: "PRESENÇA QUE CONECTA",
    kind: "social",
  },
  {
    title: "Banners e materiais publicitários",
    description: "Peças gráficas desenvolvidas para divulgar produtos, serviços e campanhas.",
    tag: "COMUNICAÇÃO QUE IMPACTA",
    kind: "banner",
  },
  {
    title: "Vídeos curtos",
    description:
      "Conteúdos visuais dinâmicos para apresentar sua marca, produtos e serviços nas redes sociais.",
    tag: "IDEIAS EM MOVIMENTO",
    kind: "video",
  },
  {
    title: "Identidade visual",
    description:
      "Uma identidade visual personalizada para transmitir a personalidade e os valores da sua empresa.",
    tag: "ESSÊNCIA QUE SE RECONHECE",
    kind: "identity",
  },
];
