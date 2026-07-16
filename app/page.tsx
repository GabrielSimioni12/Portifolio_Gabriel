"use client";

import { useEffect, useRef, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  ExternalLink,
  Code2,
  ArrowRight,
} from "lucide-react";

/* ---------------------------------------------------------------
   EDITE AQUI: links, descrições e projetos.
   Tudo que estiver marcado com "// TODO" é placeholder e precisa
   ser confirmado por você antes de publicar.
---------------------------------------------------------------- */

const LINKS = {
  github: "https://github.com/GabrielSimioni12",
  linkedin: "https://www.linkedin.com/in/gabrielsimioni22",
  email: "mailto:gabrielsimioniwo@gmail.com",
  emailDisplay: "gabrielsimioniwo@gmail.com",
  whatsapp: "https://wa.me/5511947151217",
  phoneDisplay: "+55 (11) 94715-1217",
};

const PROJECTS = [
  {
    move: "01",
    name: "Fennec",
    stack: "React · JavaScript",
    image: "/images/fennec.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Landing page institucional para a Fennec Consultoria Empresarial, com apresentação da marca, gráfico de crescimento e indicadores (clientes atendidos, anos de experiência, satisfação).",
    demo: "https://fennec-rouge.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/fennec",
  },
  {
    move: "02",
    name: "Nexus Orbital",
    stack: "JavaScript (vanilla)",
    image: "/images/nexus-orbital.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Painel de controle de missão espacial simulado: telemetria em tempo real, navegação orbital interativa e registro de tripulação. Projeto acadêmico desenvolvido para a FIAP Space Agency.",
    demo: "https://nexus-orbital-centro-de-controle-da.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/NEXUS-ORBITAL-Centro-de-Controle-da-Miss-o-rtemis-X",
  },
  {
    move: "03",
    name: "AniStream",
    stack: "Front-End",
    image: "/images/anistream.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Clone de plataforma de streaming de anime, inspirado na Crunchyroll, com foco em reprodução fiel de layout, catálogo e navegação.", // TODO: ajuste a descrição se quiser
    demo: "https://ani-stream-eight.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/AniStream",
  },
  {
    move: "04",
    name: "Deluxe Cars — Ferrari",
    stack: "Next.js",
    image: "/images/deluxe-cars.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Site institucional/showcase inspirado na Ferrari, construído em Next.js: catálogo de modelos, seção de herança da marca e player de áudio do motor.",
    demo: "https://deluxe-cars-nextjs-ccv2-jade.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/deluxe-cars-nextjs",
  },
  {
    move: "05",
    name: "Cardápio Pizzaria",
    stack: "Front-End",
    image: "/images/cardapio-pizzaria.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Cardápio digital interativo para pizzaria, com carrinho de compras, categorias de pizzas salgadas, doces e bebidas, e simulação de pedido. Projeto freelancer.",
    demo: "https://cardapio-pizzaria-ochre.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/Cardapio-Pizzaria",
  },
  {
    move: "06",
    name: "Reaper Game Cursor",
    stack: "JavaScript",
    image: "/images/reaper-game-cursor.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Cursor interativo em formato de criatura articulada (estilo réptil), que segue o movimento do mouse com animação esquelética em canvas/JavaScript.",
    demo: "https://reaper-game-cursor-2-masterizado.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/reaper_game_cursor-2-Masterizado",
  },
  {
    move: "07",
    name: "OpenWeather-TS",
    stack: "TypeScript",
    image: "/images/openweather-ts.png", // TODO: coloque um print/screenshot do projeto em public/images/
    description:
      "Weather.TS — assistente de previsão do tempo com busca por cidade, construído em TypeScript.",
    demo: "https://open-wheater-ts.vercel.app/",
    repo: "https://github.com/GabrielSimioni12/OpenWheater-ts",
  },
];

const SKILLS = [
  {
    move: "01",
    title: "Front-End",
    items: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "REST APIs"],
  },
  {
    move: "02",
    title: "Back-End & Dados",
    items: ["SQL", "Python", "Lógica de back-end", "Excel"],
  },
  {
    move: "03",
    title: "Suporte & Processos",
    items: ["Suporte técnico", "ISO 9001"],
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 h-[3px] bg-teal z-[60] transition-[width] duration-150 ease-out"
      style={{ width: `${progress}%` }}
    />
  );
}

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="aspect-video w-full rounded-md border border-dashed border-line bg-panel2 flex flex-col items-center justify-center gap-1 mb-4">
        <span className="text-muted text-xs font-mono">imagem do projeto</span>
        <span className="text-muted/60 text-[10px] font-mono">
          adicione em public{src}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-md border border-line object-cover mb-4"
    />
  );
}

function Eyebrow({ label }: { label: string }) {
  return (
    <p className="font-mono text-xs tracking-widest text-teal uppercase mb-4">
      {label}
    </p>
  );
}

function RoleTyper() {
  const roles = ["Computer Scientist", "Front-End Developer", "Data Analyst"];
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1400);
          return;
        }
        timeoutId = setTimeout(tick, 55);
      } else {
        charIndex -= 1;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          setRoleIndex((i) => (i + 1) % roles.length);
          timeoutId = setTimeout(tick, 300);
          return;
        }
        timeoutId = setTimeout(tick, 30);
      }
    };

    timeoutId = setTimeout(tick, 55);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleIndex]);

  return (
    <p className="font-mono text-base sm:text-lg text-teal mb-6 h-7">
      {"> "}
      {text}
      <span className="cursor-blink">|</span>
    </p>
  );
}

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-bg/70 border-b border-line">
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#hero" className="font-display font-bold text-sm tracking-tight">
            GS<span className="text-teal">.</span>
          </a>
          <div className="hidden sm:flex items-center gap-8 font-mono text-xs text-muted">
            <a href="#sobre" className="hover:text-ink transition-colors">sobre</a>
            <a href="#skills" className="hover:text-ink transition-colors">skills</a>
            <a href="#projetos" className="hover:text-ink transition-colors">projetos</a>
            <a href="#contato" className="hover:text-ink transition-colors">contato</a>
          </div>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono border border-line rounded px-3 py-1.5 hover:border-teal/50 hover:text-teal transition-colors"
          >
            <Linkedin size={14} />
            linkedin
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="hero" className="relative pt-40 pb-28 px-6 overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="relative max-w-5xl mx-auto">
          <p className="font-mono text-xs text-muted mb-6">
            São Paulo, Zona Leste · disponível para estágio / júnior
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-6xl leading-[1.05] tracking-tight mb-4">
            Gabriel Simioni
            <br />
            <span className="text-muted">Wodewotzky</span>
          </h1>
          <p className="text-lg sm:text-xl text-ink/90 max-w-2xl mb-1">
            Desenvolvedor de Software
          </p>
          <RoleTyper />
          <p className="text-sm sm:text-base text-muted max-w-2xl mb-10">
            Estudante de Ciência da Computação na FIAP, com foco em
            Front-End e conhecimento em análise de dados e back-end.
            Sempre buscando aprender e aplicar novos conhecimentos.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projetos"
              className="flex items-center gap-2 font-mono text-sm bg-teal text-bg font-medium rounded px-5 py-3 hover:bg-teal/90 transition-colors"
            >
              ver projetos
              <ArrowRight size={16} />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-sm border border-line rounded px-5 py-3 hover:border-teal/50 hover:text-teal transition-colors"
            >
              <Github size={16} />
              github
            </a>
            <a
              href="#contato"
              className="flex items-center gap-2 font-mono text-sm border border-line rounded px-5 py-3 hover:border-gold/50 hover:text-gold transition-colors"
            >
              <Mail size={16} />
              contato
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="px-6 py-24 border-t border-line">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl mb-6">Sobre</h2>
            <div className="max-w-2xl space-y-4 text-ink/85 leading-relaxed">
              <p>
                Sou estudante de Ciência da Computação na FIAP (4º
                semestre, período noturno) e venho me desenvolvendo como
                desenvolvedor de software, com foco principal em Front-End
                e conhecimento em back-end e banco de dados. Gosto de
                entender o sistema como um todo, não só a interface.
              </p>
              <p>
                Já tive experiências profissionais no setor financeiro,
                passando por desenvolvimento, análise de dados e suporte
                técnico — o que me deu uma visão prática de como diferentes
                partes de um sistema se conectam no dia a dia de uma
                empresa.
              </p>
              <p>
                Estou sempre buscando aprender coisas novas e aplicar esse
                conhecimento em projetos reais, com curiosidade e
                disciplina para evoluir tanto tecnicamente quanto na forma
                de resolver problemas.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-6 py-24 border-t border-line bg-panel/40">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl mb-10">Skills</h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {SKILLS.map((s) => (
              <Reveal key={s.title}>
                <div className="h-full bg-panel2 border border-line rounded-lg p-5">
                  <span className="font-mono text-xs text-teal/70">{s.move}</span>
                  <h3 className="font-display text-lg mt-2 mb-4">{s.title}</h3>
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="text-sm text-ink/80 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="px-6 py-24 border-t border-line">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl mb-10">Projetos</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {PROJECTS.map((p) => (
              <Reveal key={p.name}>
                <div className="h-full bg-panel border border-line rounded-lg p-6 flex flex-col hover:border-teal/40 transition-colors">
                  <ProjectImage src={p.image} alt={p.name} />
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-teal/70">{p.move}</span>
                    <span className="font-mono text-xs text-muted">{p.stack}</span>
                  </div>
                  <h3 className="font-display text-xl mb-2">{p.name}</h3>
                  <p className="text-sm text-ink/75 leading-relaxed mb-6 flex-1">
                    {p.description}
                  </p>
                  <div className="flex gap-3 font-mono text-xs mt-auto">
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 border border-line rounded px-3 py-2 hover:border-teal/50 hover:text-teal transition-colors"
                    >
                      <Code2 size={14} />
                      código
                    </a>
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 bg-teal/10 border border-teal/30 text-teal rounded px-3 py-2 hover:bg-teal/20 transition-colors"
                    >
                      <ExternalLink size={14} />
                      site no ar
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="px-6 py-28 border-t border-line">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <Eyebrow label="Contato" />
            <h2 className="font-display text-3xl sm:text-4xl mb-6">Vamos conversar?</h2>
            <p className="text-ink/75 max-w-xl mx-auto mb-10">
              Aberto a novas oportunidades e conversas. Se meu perfil fizer
              sentido para o seu time, é só chamar.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href={LINKS.email}
                className="flex items-center gap-2 font-mono text-sm bg-teal text-bg rounded px-5 py-3 hover:bg-teal/90 transition-colors"
              >
                <Mail size={16} />
                enviar e-mail
              </a>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm border border-line rounded px-5 py-3 hover:border-teal/50 hover:text-teal transition-colors"
              >
                <MessageCircle size={16} />
                whatsapp
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm border border-line rounded px-5 py-3 hover:border-teal/50 hover:text-teal transition-colors"
              >
                <Linkedin size={16} />
                linkedin
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm border border-line rounded px-5 py-3 hover:border-teal/50 hover:text-teal transition-colors"
              >
                <Github size={16} />
                github
              </a>
            </div>
            <p className="font-mono text-xs text-muted">
              {LINKS.emailDisplay} · {LINKS.phoneDisplay}
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="px-6 py-8 border-t border-line">
        <p className="text-center font-mono text-xs text-muted">
          Gabriel Simioni Wodewotzky · São Paulo, SP
        </p>
      </footer>
    </main>
  );
}
