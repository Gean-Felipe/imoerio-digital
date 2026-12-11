import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Plus,
  Menu,
  X,
  Instagram,
  Play,
  Pause,
} from "lucide-react";
import { useHydrated } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand, services, categories, projects, filterProjects, type Project } from "@/lib/imperio";
import arrowAsset from "@/assets/imperio-growth-arrow.asset.json";
import * as Dialog from "@radix-ui/react-dialog";

const nav = [
  ["Início", "inicio"],
  ["Serviços", "servicos"],
  ["Portfólio", "portfolio"],
  ["Sobre", "sobre"],
  ["Contato", "contato"],
] as const;
function ContactButton({ children, outline = false }: { children: ReactNode; outline?: boolean }) {
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
      return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * 0.09}px, ${(event.clientY - box.top - box.height / 2) * 0.15}px)`;
  };
  return (
    <a
      className={`action ${outline ? "action-outline" : "action-primary"}`}
      href={brand.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={move}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
export function Studio({
  category,
  onCategory,
  view = "inicio",
}: {
  category: string;
  onCategory: (value: string) => void;
  view?: string;
}) {
  const page = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".hero-line > span", {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
        });
        gsap.from(".hero-description, .hero-actions", {
          opacity: 0,
          y: 20,
          delay: 0.5,
          duration: 0.8,
          stagger: 0.15,
        });
        gsap.from(".hero-art", { opacity: 0, scale: 0.88, duration: 1.5, ease: "power3.out" });
        gsap.to(".hero-art img", {
          y: 38,
          rotation: 1.5,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const trigger = { trigger: el, start: "top 92%", once: true };
          if (el.classList.contains("section-label")) {
            gsap.from(el, { opacity: 0, duration: 0.6, ease: "power2.out", scrollTrigger: trigger });
          } else if (el.matches("h2")) {
            gsap.from(el, {
              clipPath: "inset(0 0 100% 0)",
              opacity: 0.25,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: trigger,
            });
          } else {
            gsap.from(el, {
              y: 24,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: trigger,
            });
          }
        });
        gsap.utils.toArray<HTMLElement>(".difference-row").forEach((el, index) => {
          gsap.from(el, {
            opacity: 0,
            x: -18,
            duration: 0.6,
            delay: index * 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".project-image").forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(100% 0 0 0)",
            scale: 1.06,
            duration: 1,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
      }, page);
      return () => context.revert();
    });
    const scroll = () => setScrolled(window.scrollY > 35);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    page.current?.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => {
      media.revert();
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  const spotlight = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };
  const filtered = filterProjects(projects, category);
  return (
    <div ref={page} className={`studio view-${view}`}>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a
          href={view === "inicio" ? "#inicio" : "/"}
          className="brand-name"
          aria-label="Império Digital — início"
        >
          IMPÉRIO<span>DIGITAL</span>
          <small>ESTÚDIO CRIATIVO</small>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={view === "inicio" ? `#${id}` : id === "inicio" ? "/" : `/${id}`}
              className={(view === "inicio" ? active : view) === id ? "active" : ""}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-contact">
          <ContactButton>Solicitar orçamento</ContactButton>
        </div>
        <Dialog.Root open={menu} onOpenChange={setMenu}>
          <Dialog.Trigger asChild>
            <button className="menu-toggle" aria-label="Abrir menu">
              <Menu />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="menu-overlay" />
            <Dialog.Content className="mobile-menu">
              <Dialog.Title>Explore a Império</Dialog.Title>
              <Dialog.Description className="sr-only">
                Navegue pelas seções do site.
              </Dialog.Description>
              <Dialog.Close className="menu-close" aria-label="Fechar menu">
                <X />
              </Dialog.Close>
              <nav aria-label="Navegação mobile">
                {nav.map(([label, id]) => (
                  <a
                    key={id}
                    href={view === "inicio" ? `#${id}` : id === "inicio" ? "/" : `/${id}`}
                    onClick={() => setMenu(false)}
                  >
                    {label}
                    <ArrowUpRight />
                  </a>
                ))}
              </nav>
              <ContactButton>Solicitar orçamento</ContactButton>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </header>
      <main id="conteudo">
        {view === "inicio" && (
          <section id="inicio" className="hero spotlight" onMouseMove={spotlight}>
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-topline">
              <span>ESTRATÉGIA. DESIGN. CRESCIMENTO.</span>
              <span>INDEPENDENTE POR ESSÊNCIA.</span>
            </div>
            <div className="hero-art">
              <img
                src={arrowAsset.url}
                alt="Escultura metálica laranja de uma seta ascendente, representando crescimento"
                width={1024}
                height={1024}
                fetchPriority="high"
              />
              <span className="art-note">
                DIREÇÃO CRIATIVA
                <br />
                <b>SEMPRE EM FRENTE ↗</b>
              </span>
            </div>
            <div className="hero-copy">
              <h1 aria-label="Ideias que movem marcas.">
                <span className="hero-line">
                  <span>IDEIAS QUE</span>
                </span>
                <span className="hero-line">
                  <span className="text-primary">MOVEM</span>
                </span>
                <span className="hero-line">
                  <span>
                    MARCAS<span className="text-silver">.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                Design estratégico, identidade visual e marketing digital para empresas que querem
                se destacar e conquistar novos clientes.
              </p>
              <div className="hero-actions">
                <a
                  className="action action-primary"
                  href={view === "inicio" || view === "servicos" ? "#servicos" : "/servicos"}
                >
                  Conheça nossos serviços <ArrowUpRight size={18} />
                </a>
                <a
                  className="text-link"
                  href={brand.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Fale com a Império <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="hero-bottom">
              <a href="#sobre">
                <ArrowDown size={16} /> ROLE PARA EXPLORAR
              </a>
              <span>
                CRIATIVIDADE COM PROPÓSITO.
                <br />
                PRESENÇA COM PERSONALIDADE.
              </span>
              <span className="hero-coordinate">
                DESIGN QUE LEVA
                <br />
                SUA MARCA ALÉM ↗
              </span>
            </div>
          </section>
        )}
        <div className={`marquee ${paused ? "is-paused" : ""}`}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((n) => (
              <span key={n}>
                DESIGN <i>✳</i> CRIATIVIDADE <i>✳</i> IDENTIDADE VISUAL <i>✳</i> MARKETING DIGITAL{" "}
                <i>✳</i> CRESCIMENTO <i>✳</i>{" "}
              </span>
            ))}
          </div>
          <span className="sr-only">
            Design, criatividade, identidade visual, marketing digital e crescimento.
          </span>
          {hydrated && (
            <button
              aria-label={paused ? "Retomar movimento" : "Pausar movimento"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          )}
        </div>
        {(view === "inicio" || view === "sobre") && (
          <section id="sobre" className="section about">
            <div className="section-label" data-reveal>
              <span>01 / A ESSÊNCIA</span>
              <span>CRIATIVIDADE É O NOSSO PONTO DE PARTIDA.</span>
            </div>
            <div className="about-grid">
              <h2 data-reveal>
                CRIATIVIDADE
                <br />
                QUE FAZ SUA
                <br />
                MARCA <span className="text-silver">AVANÇAR.</span>
              </h2>
              <div className="about-text" data-reveal>
                <p>
                  A Império Digital acredita que uma presença digital bem construída faz toda a
                  diferença.
                </p>
                <p className="secondary-copy">
                  Unimos criatividade, design e comunicação visual para ajudar negócios a se
                  destacarem, fortalecerem sua identidade e criarem conexões com seus clientes.
                </p>
                <a href={view === "inicio" ? "#servicos" : "/servicos"} className="text-link">
                  Conheça o que podemos criar <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </section>
        )}
        {(view === "inicio" || view === "servicos") && (
          <section id="servicos" className="section services">
            <div className="section-label" data-reveal>
              <span>02 / O QUE FAZEMOS</span>
              <span>DO PRIMEIRO CONCEITO AO ÚLTIMO DETALHE.</span>
            </div>
            <div className="section-heading" data-reveal>
              <h2>
                SOLUÇÕES CRIATIVAS.
                <br />
                <span className="muted-heading">MARCAS QUE CRESCEM.</span>
              </h2>
              <p>
                Seu negócio tem potencial.
                <br />
                Nós damos forma a ele.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <a
                  href={brand.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`service-card ${service.kind} spotlight`}
                  key={service.kind}
                  data-reveal
                  onMouseMove={spotlight}
                >
                  <div className="service-top">
                    <span>0{index + 1}</span>
                    <ArrowUpRight size={24} />
                  </div>
                  <div className={`service-visual visual-${service.kind}`} aria-hidden="true">
                    {service.kind === "social" ? (
                      <>
                        <div className="social-paper paper-back">
                          IDEIAS
                          <br />
                          QUE
                          <br />
                          <b>CONECTAM.</b>
                        </div>
                        <div className="social-paper paper-front">
                          <span>IMPÉRIO / DESIGN</span>
                          <b>
                            FAÇA
                            <br />
                            SUA MARCA
                            <br />
                            ACONTECER<span>↗</span>
                          </b>
                          <small>ESTRATÉGIA + CRIATIVIDADE</small>
                        </div>
                      </>
                    ) : service.kind === "banner" ? (
                      <div className="banner-art">
                        <span>O PRÓXIMO NÍVEL</span>
                        <b>É SEU.</b>
                        <ArrowUpRight />
                        <small>COMUNICAÇÃO COM ATITUDE.</small>
                      </div>
                    ) : service.kind === "video" ? (
                      <div className="video-art">
                        <span>
                          REC <i />
                        </span>
                        <div className="play-disc">
                          <Play fill="currentColor" />
                        </div>
                        <div className="timeline">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                        <small>00:00 / SUA PRÓXIMA IDEIA</small>
                      </div>
                    ) : (
                      <div className="identity-art">
                        <b>
                          Aa<span>↗</span>
                        </b>
                        <div>
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                        <small>FORMA. COR. PERSONALIDADE.</small>
                      </div>
                    )}
                  </div>
                  <div className="service-copy">
                    <small>{service.tag}</small>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="services-foot">
              <span>UMA BOA IDEIA É SÓ O COMEÇO.</span>
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Vamos criar algo juntos <ArrowUpRight size={18} />
              </a>
            </div>
          </section>
        )}
        {(view === "inicio" || view === "portfolio") && (
          <section id="portfolio" className="section portfolio">
            <div className="section-label" data-reveal>
              <span>03 / PORTFÓLIO</span>
              <span>CONCEITO QUE GANHA FORMA.</span>
            </div>
            <div className="section-heading" data-reveal>
              <h2>
                TRABALHOS QUE
                <br />
                <span className="text-silver">FALAM POR SI.</span>
              </h2>
              <p>
                Design feito para representar.
                <br />
                Criatividade feita para conectar.
              </p>
            </div>
            <div className="portfolio-filters" aria-label="Filtrar trabalhos">
              {categories.map((value) => (
                <button
                  key={value}
                  aria-pressed={category === value}
                  onClick={() => onCategory(value)}
                >
                  {value}
                  {filterProjects(projects, value).length > 0 && (
                    <span>
                      {filterProjects(projects, value).length.toString().padStart(2, "0")}
                    </span>
                  )}
                </button>
              ))}
            </div>
            {filtered.length ? (
              <div className="project-grid">
                {filtered.map((project) => (
                  <button
                    className="project-card"
                    key={project.id}
                    onClick={() => setSelected(project)}
                    aria-label={`Ver projeto ${project.title}`}
                  >
                    <img
                      className="project-image"
                      src={project.image}
                      alt={project.title}
                      width={1000}
                      height={800}
                      loading="lazy"
                    />
                    <span>
                      {project.title}
                      <ArrowUpRight />
                    </span>
                    <small>{project.category}</small>
                  </button>
                ))}
              </div>
            ) : (
              <div className="portfolio-empty">
                <div className="empty-graphic" aria-hidden="true">
                  <span>↗</span>
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <small>
                    {category === "Todos"
                      ? "NOSSA GALERIA ESTÁ EM PREPARAÇÃO"
                      : category.toUpperCase()}
                  </small>
                  <h3>
                    O próximo destaque
                    <br />
                    pode ser a sua marca.
                  </h3>
                  <p>
                    {category === "Todos"
                      ? "Em breve, nossos trabalhos reais por aqui. Enquanto isso, vamos conversar sobre a sua próxima ideia?"
                      : `Os trabalhos de ${category.toLowerCase()} serão apresentados aqui assim que estiverem disponíveis.`}
                  </p>
                  <ContactButton>Vamos criar o seu projeto</ContactButton>
                </div>
                <span className="empty-index">EM BREVE / 00</span>
              </div>
            )}
          </section>
        )}
        {view === "inicio" && (
          <section className="section differences spotlight" onMouseMove={spotlight}>
            <div className="section-label" data-reveal>
              <span>04 / NOSSO OLHAR</span>
              <span>NADA AQUI É POR ACASO.</span>
            </div>
            <div className="difference-grid">
              <h2 data-reveal>
                DETALHES
                <br />
                QUE FAZEM A<br />
                <span className="text-primary">DIFERENÇA.</span>
              </h2>
              <div>
                {[
                  [
                    "Criatividade personalizada",
                    "Cada projeto deve refletir a personalidade da sua marca.",
                  ],
                  [
                    "Identidade consistente",
                    "Comunicação visual alinhada à imagem que sua empresa deseja transmitir.",
                  ],
                  [
                    "Atenção aos detalhes",
                    "Cuidado com composição, cores, tipografia e acabamento.",
                  ],
                  [
                    "Foco em comunicação",
                    "Materiais desenvolvidos para comunicar melhor e valorizar negócios.",
                  ],
                ].map(([title, copy], index) => (
                  <div className="difference-row" key={title} data-reveal>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{copy}</p>
                    </div>
                    <Plus size={20} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
        {view === "inicio" && (
          <section className="section instagram-section">
            <div className="section-label" data-reveal>
              <span>05 / CONECTE-SE</span>
              <span>CRIATIVIDADE NÃO PARA.</span>
            </div>
            <div className="instagram-grid" data-reveal>
              <div>
                <h2>
                  ACOMPANHE NOSSA
                  <br />
                  <span className="muted-heading">CRIATIVIDADE.</span>
                </h2>
                <p>
                  Ideias, design e novas perspectivas.
                  <br />
                  Encontre a Império no Instagram.
                </p>
              </div>
              <a
                className="instagram-profile"
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={34} strokeWidth={1.4} />
                <div>
                  <h3>Império Digital</h3>
                  <span>{brand.handle}</span>
                  <small>Design e marketing digital</small>
                </div>
                <ArrowUpRight size={24} />
                <span className="instagram-follow">Seguir no Instagram</span>
              </a>
            </div>
          </section>
        )}
        {(view === "inicio" || view === "contato") && (
          <section id="contato" className="section final-cta spotlight" onMouseMove={spotlight}>
            <div className="section-label" data-reveal>
              <span>06 / SEU PRÓXIMO PASSO</span>
              <span>VAMOS MAIS LONGE. JUNTOS.</span>
            </div>
            <div className="cta-inner" data-reveal>
              <h2>
                SUA MARCA MERECE
                <br />
                IR <span className="text-primary">MAIS LONGE.</span>
              </h2>
              <div className="cta-side">
                <p>
                  Vamos transformar suas ideias em uma presença digital que realmente represente o
                  potencial do seu negócio?
                </p>
                <ContactButton>Quero fortalecer minha marca</ContactButton>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="section footer">
        <div className="footer-top">
          <div>
            <a href={view === "inicio" ? "#inicio" : "/"} className="brand-name">
              IMPÉRIO<span>DIGITAL</span>
            </a>
            <p>
              Ideias com propósito.
              <br />
              Marcas com personalidade.
            </p>
          </div>
          <div className="footer-links">
            <small>EXPLORE</small>
            {nav.slice(1).map(([name, id]) => (
              <a key={id} href={view === "inicio" ? `#${id}` : `/${id}`}>
                {name}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <small>O QUE CRIAMOS</small>
            {services.map((service) => (
              <a
                key={service.kind}
                href={view === "inicio" || view === "servicos" ? "#servicos" : "/servicos"}
              >
                {service.title}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <small>VAMOS CONVERSAR</small>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer">
              Instagram <ArrowUpRight size={14} />
            </a>
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp <ArrowUpRight size={14} />
            </a>
            <span className="footer-note">
              Sua próxima ideia
              <br />
              começa com um oi.
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Império Digital. Todos os direitos reservados.</span>
          <span>FEITO DE IDEIAS. MOVIDO POR CRIATIVIDADE. ↗</span>
          <a href={view === "inicio" ? "#inicio" : "/"} aria-label="Voltar ao início">
            <ArrowUpRight size={22} />
          </a>
        </div>
      </footer>
      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="project-overlay" />
          <Dialog.Content className="project-modal">
            <Dialog.Close aria-label="Fechar projeto" className="menu-close">
              <X />
            </Dialog.Close>
            <Dialog.Title>{selected?.title}</Dialog.Title>
            <Dialog.Description>{selected?.description}</Dialog.Description>
            {selected && (
              <img src={selected.image} alt={selected.title} width={1000} height={800} />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
