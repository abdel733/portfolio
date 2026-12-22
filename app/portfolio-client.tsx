"use client";

import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  Command,
  FileText,
  FolderKanban,
  GraduationCap,
  Globe2,
  Mail,
  Minus,
  Monitor,
  Phone,
  ScanLine,
  Sparkles,
  Terminal,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

type AppId = "about" | "work" | "stack" | "cv" | "terminal";
type Locale = "fr" | "en";
type LocalizedText = Record<Locale, string>;

type PortfolioProject = {
  index: string;
  name: LocalizedText;
  client: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  outcome: LocalizedText;
  stack: string[];
  color: string;
  status: "live" | "deployment" | "completed";
  href?: string;
  proofs?: { value: LocalizedText; label: LocalizedText; href: string }[];
};

function translate(locale: Locale, french: string, english: string) {
  return locale === "fr" ? french : english;
}

const projects: PortfolioProject[] = [
  {
    index: "01",
    name: { fr: "Kolyme", en: "Kolyme" },
    client: { fr: "Resolvue", en: "Resolvue" },
    category: { fr: "LOGISTIQUE · EUROPE ↔ AFRIQUE", en: "LOGISTICS · EUROPE ↔ AFRICA" },
    description: {
      fr: "Plateforme de livraison transfrontalière de colis entre l'Europe et l'Afrique, développée jusqu'à sa mise en ligne.",
      en: "A cross-border parcel delivery platform connecting Europe and Africa, developed through to launch.",
    },
    outcome: {
      fr: "Un service international désormais accessible en ligne.",
      en: "An international delivery service now available online.",
    },
    stack: ["Next.js", "NestJS"],
    color: "mint",
    status: "live",
    href: "https://kolyme.com/",
  },
  {
    index: "02",
    name: { fr: "Colever", en: "Colever" },
    client: { fr: "Produit BEEWTON", en: "BEEWTON product" },
    category: { fr: "TALENTS TECH · FRANCE", en: "TECH TALENT · FRANCE" },
    description: {
      fr: "Marketplace qui met en relation des indépendants et des entreprises autour de missions IT.",
      en: "A marketplace connecting independent tech professionals with companies seeking IT talent.",
    },
    outcome: {
      fr: "Une plateforme en ligne pour connecter talents et entreprises.",
      en: "A live platform connecting independent talent with businesses.",
    },
    proofs: [
      {
        value: { fr: "+8 000", en: "+8,000" },
        label: {
          fr: "professionnels dans la communauté Colever",
          en: "professionals in the Colever community",
        },
        href: "https://colever.com/avantages/",
      },
      {
        value: { fr: "Groupe La Poste", en: "La Poste Group" },
        label: {
          fr: "Colever référencé au sein du groupe",
          en: "Colever listed as a group reference",
        },
        href: "https://colever.com/colever-groupe-la-poste/",
      },
    ],
    stack: ["Laravel", "Vue.js", "Inertia.js"],
    color: "blue",
    status: "live",
    href: "https://platform.colever.com",
  },
  {
    index: "03",
    name: { fr: "Lettre recommandée électronique", en: "Electronic registered mail" },
    client: { fr: "La Poste du Bénin", en: "La Poste du Bénin" },
    category: { fr: "SERVICE PUBLIC · BÉNIN", en: "PUBLIC SERVICE · BENIN" },
    description: {
      fr: "Dématérialisation de l'envoi et de la réception de lettres recommandées pour l'opérateur postal national.",
      en: "Digitizing the sending and receipt of registered mail for Benin's national postal service.",
    },
    outcome: {
      fr: "Un service postal public en cours de déploiement numérique.",
      en: "A public postal service undergoing digital rollout.",
    },
    stack: ["Laravel", "Vue.js"],
    color: "orange",
    status: "deployment",
    href: "http://lre.laposte.bj",
  },
  {
    index: "04",
    name: { fr: "Gestion des terminaux", en: "Terminal management" },
    client: { fr: "Loterie Nationale du Bénin", en: "Benin National Lottery" },
    category: { fr: "PROJET NATIONAL · BÉNIN", en: "NATIONAL PROJECT · BENIN" },
    description: {
      fr: "Plateforme métier de gestion des terminaux commandée par la Loterie Nationale du Bénin.",
      en: "A business platform for managing terminals, commissioned by the Benin National Lottery.",
    },
    outcome: {
      fr: "Un outil numérique en cours de déploiement pour un acteur national.",
      en: "A digital operations tool being rolled out for a national institution.",
    },
    stack: ["Web"],
    color: "violet",
    status: "deployment",
  },
  {
    index: "05",
    name: { fr: "Plateforme tourisme", en: "Tourism platform" },
    client: {
      fr: "Ministère du Tourisme, de la Culture et des Arts",
      en: "Ministry of Tourism, Culture and the Arts",
    },
    category: { fr: "CULTURE & TOURISME · BÉNIN", en: "CULTURE & TOURISM · BENIN" },
    description: {
      fr: "Conception d'une plateforme web pour le Ministère du Tourisme, de la Culture et des Arts du Bénin.",
      en: "Development of a web platform for Benin's Ministry of Tourism, Culture and the Arts.",
    },
    outcome: {
      fr: "Une réalisation pour une institution publique nationale.",
      en: "A digital project delivered for a national public institution.",
    },
    stack: ["Web"],
    color: "gold",
    status: "completed",
  },
];

const experience = [
  {
    period: { fr: "AOÛT 2025 — AOÛT 2026", en: "AUG 2025 — AUG 2026" },
    role: { fr: "Développeur Web Full Stack", en: "Full-Stack Web Developer" },
    company: { fr: "Resolvue", en: "Resolvue" },
    place: { fr: "À distance · Temps plein", en: "Remote · Full-time" },
    detail: {
      fr: "Développement de Kolyme, une plateforme de livraison de colis entre l'Europe et l'Afrique, avec Next.js et NestJS.",
      en: "Built Kolyme, a cross-border parcel delivery platform connecting Europe and Africa, using Next.js and NestJS.",
    },
  },
  {
    period: { fr: "DÉC. 2023 — AOÛT 2025", en: "DEC 2023 — AUG 2025" },
    role: { fr: "Développeur Web Full Stack", en: "Full-Stack Web Developer" },
    company: { fr: "BEEWTON", en: "BEEWTON" },
    place: { fr: "Cotonou, Bénin", en: "Cotonou, Benin" },
    detail: {
      fr: "Réalisation de plateformes pour le freelancing, la lettre recommandée électronique et la gestion de terminaux. Expérience débutée par un stage professionnel (déc. 2023 — juin 2024).",
      en: "Delivered platforms for freelance talent, electronic registered mail and terminal management. Started as a professional intern (Dec 2023 — Jun 2024).",
    },
  },
  {
    period: { fr: "SEPT. — OCT. 2022", en: "SEP — OCT 2022" },
    role: { fr: "Développeur Web Full Stack", en: "Full-Stack Web Developer" },
    company: { fr: "Star Labs", en: "Star Labs" },
    place: { fr: "Bénin", en: "Benin" },
    detail: {
      fr: "Développement d'une plateforme pour le Ministère du Tourisme, de la Culture et des Arts du Bénin.",
      en: "Developed a platform for Benin's Ministry of Tourism, Culture and the Arts.",
    },
  },
  {
    period: { fr: "MARS — AOÛT 2022", en: "MAR — AUG 2022" },
    role: { fr: "Stagiaire académique", en: "Academic Intern" },
    company: { fr: "Stage académique", en: "Academic internship" },
    place: { fr: "Bénin", en: "Benin" },
    detail: {
      fr: "Stage académique réalisé dans le cadre de ma formation en génie logiciel.",
      en: "Academic internship completed as part of my Software Engineering degree.",
    },
  },
];

const skills = [
  { group: { fr: "LANGAGES", en: "LANGUAGES" }, items: ["PHP", "JavaScript", "HTML5", "CSS"] },
  {
    group: { fr: "FRAMEWORKS", en: "FRAMEWORKS" },
    items: ["Laravel", "Vue.js", "Inertia.js", "Angular", "NestJS", "Next.js"],
  },
  { group: { fr: "DONNÉES", en: "DATA" }, items: ["MySQL", "PostgreSQL"] },
  { group: { fr: "OUTILS & DESIGN", en: "TOOLS & DESIGN" }, items: ["WordPress", "Photoshop", "Git"] },
];

const appInfo: Record<AppId, Record<Locale, { title: string; subtitle: string }>> = {
  about: {
    fr: { title: "À propos", subtitle: "IDENTITÉ & PARCOURS" },
    en: { title: "About", subtitle: "PROFILE & BACKGROUND" },
  },
  work: {
    fr: { title: "Projets", subtitle: "TRAVAUX SÉLECTIONNÉS" },
    en: { title: "Projects", subtitle: "SELECTED WORK" },
  },
  stack: {
    fr: { title: "Technologies", subtitle: "BOÎTE À OUTILS" },
    en: { title: "Technologies", subtitle: "TOOLKIT" },
  },
  cv: {
    fr: { title: "Mon parcours", subtitle: "EXPÉRIENCES & FORMATION" },
    en: { title: "My background", subtitle: "EXPERIENCE & EDUCATION" },
  },
  terminal: {
    fr: { title: "Alim Shell", subtitle: "INTERFACE EN LIGNE DE COMMANDE" },
    en: { title: "Alim Shell", subtitle: "COMMAND-LINE INTERFACE" },
  },
};

function LogoMark() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <span>A</span>
      <i />
    </div>
  );
}

function ProjectCard({
  project,
  locale,
}: {
  project: PortfolioProject;
  locale: Locale;
}) {
  const status =
    project.status === "live"
      ? locale === "fr" ? "EN LIGNE" : "LIVE"
      : project.status === "deployment"
        ? locale === "fr" ? "DÉPLOIEMENT" : "ROLLING OUT"
        : "STAR LABS · 2022";

  return (
    <article className={`project-card project-${project.color}`}>
      <div className="project-card-top">
        <span className="project-index">{project.index} / 05</span>
        <span className="project-status">
          <i />
          {status}
        </span>
      </div>
      <div className="project-art" aria-hidden="true">
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-core">
          {project.index === "01" ? "K" : project.index === "02" ? "C" : "A"}
        </span>
        <ScanLine size={18} strokeWidth={1.4} className="art-scan" />
      </div>
      <div className="project-card-copy">
        <p className="eyebrow">{project.category[locale]}</p>
        <h3>{project.name[locale]}</h3>
        <p className="project-client">
          <span>{locale === "fr" ? "CLIENT / PORTEUR" : "CLIENT / PARTNER"}</span>
          <strong>{project.client[locale]}</strong>
        </p>
        <p className="project-description">{project.description[locale]}</p>
        <p className="project-outcome">
          <ArrowUpRight size={14} />
          {project.outcome[locale]}
        </p>
        {project.proofs && (
          <div className="project-proofs">
            {project.proofs.map((proof) => (
              <a
                className="project-proof"
                href={proof.href}
                key={proof.value[locale]}
                target="_blank"
                rel="noreferrer"
              >
                <strong>{proof.value[locale]}</strong>
                <span>{proof.label[locale]}</span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        )}
        <div className="tag-row">
          {project.stack.map((item) => (
            <span className="tech-tag" key={item}>
              {item}
            </span>
          ))}
        </div>
        {project.href ? (
          <a
            className="project-link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${locale === "fr" ? "Visiter" : "Visit"} ${project.name[locale]}`}
          >
            {locale === "fr" ? "Voir le projet" : "View project"} <ArrowUpRight size={15} />
          </a>
        ) : (
          <span className="project-link project-link-muted">
            {locale === "fr" ? "Projet professionnel" : "Professional project"} <ArrowUpRight size={15} />
          </span>
        )}
      </div>
    </article>
  );
}

function ProjectGrid({ locale }: { locale: Locale }) {
  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <ProjectCard key={project.index} project={project} locale={locale} />
      ))}
    </div>
  );
}

function ExperienceList({ locale }: { locale: Locale }) {
  return (
    <div className="experience-list">
      {experience.map((item, index) => (
        <article className="experience-item" key={`${item.company.fr}-${item.period.fr}`}>
          <div className="experience-marker">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <i />
          </div>
          <div className="experience-content">
            <p className="eyebrow">{item.period[locale]}</p>
            <h3>{item.role[locale]}</h3>
            <p className="experience-company">
              {item.company[locale]} <span>·</span> {item.place[locale]}
            </p>
            <p className="experience-detail">{item.detail[locale]}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function AppWindow({
  app,
  onClose,
  locale,
}: {
  app: AppId;
  onClose: () => void;
  locale: Locale;
}) {
  const [history, setHistory] = useState<
    { command: string; output: string }[]
  >([]);
  const [command, setCommand] = useState("");
  const windowRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";
    windowRef.current?.querySelector<HTMLButtonElement>(".window-controls button")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entered = command.trim();
    if (!entered) return;
    const [verb] = entered.toLowerCase().split(/\s+/);
    const responses: Record<string, string> =
      locale === "fr"
        ? {
            help: "Commandes : help · about · projects · skills · cv · contact · clear",
            about: "Abdel-Alim Alassane — développeur web full stack disponible pour des collaborations internationales.",
            projects: "Projets : logistique internationale, marketplace IT et plateformes pour des institutions publiques béninoises.",
            skills: "PHP, JavaScript, Laravel, Vue.js, Inertia.js, Angular, NestJS, Next.js, MySQL, PostgreSQL, WordPress.",
            cv: "Licence professionnelle en Génie Logiciel, IFRI, 2023. Expériences chez Resolvue, BEEWTON et Star Labs.",
            contact: "Écrivez-moi : alim.alassane1@gmail.com · +229 01 66 63 12 83",
          }
        : {
            help: "Commands: help · about · projects · skills · cv · contact · clear",
            about: "Abdel-Alim Alassane — full-stack web developer available for international collaborations.",
            projects: "Projects: international logistics, an IT talent marketplace and platforms for Beninese public institutions.",
            skills: "PHP, JavaScript, Laravel, Vue.js, Inertia.js, Angular, NestJS, Next.js, MySQL, PostgreSQL and WordPress.",
            cv: "Professional degree in Software Engineering, IFRI, 2023. Experience at Resolvue, BEEWTON and Star Labs.",
            contact: "Email me: alim.alassane1@gmail.com · +229 01 66 63 12 83",
          };

    if (verb === "clear") {
      setHistory([]);
    } else {
      setHistory((previous) => [
        ...previous,
        {
          command: entered,
          output:
            responses[verb] ??
            translate(locale, `Commande inconnue : "${entered}". Tapez "help" pour voir les commandes.`, `Unknown command: "${entered}". Type "help" to see available commands.`),
        },
      ]);
    }
    setCommand("");
  }

  return (
    <div
      className="window-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={windowRef}
        className={`app-window ${app === "terminal" ? "terminal-window" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="window-title"
      >
        <header className="window-chrome">
          <div className="window-controls">
            <button onClick={onClose} aria-label={translate(locale, "Fermer la fenêtre", "Close window")}>
              <X size={12} />
            </button>
            <button onClick={onClose} aria-label={translate(locale, "Réduire la fenêtre", "Minimize window")}>
              <Minus size={12} />
            </button>
            <span />
          </div>
          <div className="window-titlebar">
            <span>ALIM OS</span>
            <ChevronRight size={12} />
            <span id="window-title">{appInfo[app][locale].title}</span>
          </div>
          <span className="window-version">v.01</span>
        </header>
        <div className="window-content">
          <div className="window-heading">
            <p className="eyebrow">{appInfo[app][locale].subtitle}</p>
            <h2>{appInfo[app][locale].title}</h2>
          </div>
          {app === "about" && (
            <div className="about-window-content">
              <div className="about-window-photo">
                <Image
                  src="/abdel-alim.jpg"
                  alt={translate(locale, "Portrait d'Abdel-Alim Alassane", "Portrait of Abdel-Alim Alassane")}
                  fill
                  sizes="(max-width: 640px) 80vw, 260px"
                />
              </div>
              <div>
                <p className="about-lead">
                  {translate(locale, "Je transforme des défis métier en produits numériques qui font avancer les organisations.", "I turn business challenges into digital products that move organizations forward.")}
                </p>
                <p className="window-body-copy">
                  {translate(locale, "Développeur web full stack, j'interviens du front-end au back-end pour concevoir et livrer des plateformes. Mon expérience couvre la logistique internationale, les services numériques et des projets réalisés pour des institutions publiques béninoises.", "As a full-stack web developer, I work across frontend and backend to design and deliver platforms. My experience spans international logistics, digital services and projects commissioned by Beninese public institutions.")}
                </p>
                <div className="detail-pills">
                  <span>
                    <Globe2 size={14} /> {translate(locale, "Collaboration internationale", "International collaboration")}
                  </span>
                  <span>
                    <GraduationCap size={14} /> {translate(locale, "Licence professionnelle", "Professional degree")}
                  </span>
                </div>
              </div>
            </div>
          )}
          {app === "work" && <ProjectGrid locale={locale} />}
          {app === "stack" && (
            <div className="skills-grid">
              {skills.map((group) => (
                <section className="skill-group" key={group.group.fr}>
                  <p className="eyebrow">{group.group[locale]}</p>
                  <div className="skill-list">
                    {group.items.map((skill) => (
                      <span key={skill}>
                        <Code2 size={14} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              ))}
              <section className="skill-group language-group">
                <p className="eyebrow">{translate(locale, "LANGUES", "LANGUAGES")}</p>
                <div className="skill-list">
                  <span>
                    <Globe2 size={14} />
                    {translate(locale, "Français", "French")}
                  </span>
                  <span>
                    <Globe2 size={14} />
                    {translate(locale, "Anglais", "English")}
                  </span>
                </div>
              </section>
            </div>
          )}
          {app === "cv" && (
            <>
              <ExperienceList locale={locale} />
              <div className="education-block">
                <p className="eyebrow">{translate(locale, "FORMATION", "EDUCATION")}</p>
                <div className="education-row">
                  <GraduationCap size={18} />
                  <div>
                    <h3>{translate(locale, "Licence professionnelle en Génie Logiciel", "Professional degree in Software Engineering")}</h3>
                    <p>IFRI · 2023</p>
                  </div>
                </div>
                <div className="education-row">
                  <GraduationCap size={18} />
                  <div>
                    <h3>{translate(locale, "Baccalauréat série C", "Science Baccalaureate (Series C)")}</h3>
                    <p>CEG d&apos;Adjohoun · 2019</p>
                  </div>
                </div>
                <div className="education-row">
                  <GraduationCap size={18} />
                  <div>
                    <h3>{translate(locale, "BEPC · CEP", "BEPC · CEP (school certificates)")}</h3>
                    <p>{translate(locale, "CEG d'Adjohoun · 2016 · EPP de Daka · 2012", "CEG d'Adjohoun · 2016 · Daka Public Primary School · 2012")}</p>
                  </div>
                </div>
              </div>
            </>
          )}
          {app === "terminal" && (
            <div className="terminal-body">
              <p className="terminal-welcome">
                ALIM SHELL [version 1.0.0]
                <br />
                {translate(locale, "Un espace pour explorer mon univers. Tapez ", "Explore my world. Type ")}<b>help</b>{translate(locale, " pour commencer.", " to get started.")}
              </p>
              {history.map((item, index) => (
                <div className="terminal-entry" key={`${item.command}-${index}`}>
                  <p>
                    <span>alim@world</span>:~$ {item.command}
                  </p>
                  <p className="terminal-output">{item.output}</p>
                </div>
              ))}
              <form className="terminal-form" onSubmit={runCommand}>
                <label htmlFor="terminal-command">
                  <span>alim@world</span>:~$
                </label>
                <input
                  id="terminal-command"
                  autoComplete="off"
                  autoFocus
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="help"
                />
              </form>
            </div>
          )}
          {app === "about" && (
            <a className="window-contact-link" href="mailto:alim.alassane1@gmail.com">
              {translate(locale, "Parlons de votre projet", "Let's discuss your project")} <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <footer className="window-footer">
          <span>
            <i /> {translate(locale, "SESSION ACTIVE", "SESSION ACTIVE")}
          </span>
          <span>{appInfo[app][locale].subtitle}</span>
        </footer>
      </section>
    </div>
  );
}

export default function Home({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState(initialLocale);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [shellInput, setShellInput] = useState("");
  const [shellHistory, setShellHistory] = useState<
    { command: string; output: string }[]
  >([]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveApp(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => {
      target.classList.add("reveal-on-scroll");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  function openApp(app: AppId) {
    setActiveApp(app);
  }

  function changeLocale(nextLocale: Locale) {
    setLocale(nextLocale);
    setActiveApp(null);
    setShellHistory([]);
    document.documentElement.lang = nextLocale;
    document.cookie = `portfolio-locale=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  function runShellCommand(rawCommand: string) {
    const entered = rawCommand.trim();
    if (!entered) return;

    const parts = entered.toLowerCase().split(/\s+/);
    const action = parts[0] === "open" ? parts[1] : parts[0];
    const routes: Record<string, AppId> = {
      about: "about",
      projects: "work",
      skills: "stack",
      stack: "stack",
      cv: "cv",
    };
    const responses: Record<string, string> =
      locale === "fr"
        ? {
            help: "Commandes : about · projects · skills · cv · contact · clear",
            whoami: "Abdel-Alim Alassane — développeur full stack disponible pour des collaborations internationales.",
            about: "Ouverture du module identité…",
            projects: "5 projets chargés. Ouverture de la galerie…",
            skills: "Boîte à outils chargée. Ouverture des technologies…",
            stack: "Boîte à outils chargée. Ouverture des technologies…",
            cv: "Parcours professionnel chargé…",
            contact: "Contact : alim.alassane1@gmail.com · +229 01 66 63 12 83",
          }
        : {
            help: "Commands: about · projects · skills · cv · contact · clear",
            whoami: "Abdel-Alim Alassane — full-stack developer available for international collaborations.",
            about: "Opening profile module…",
            projects: "5 projects loaded. Opening project gallery…",
            skills: "Toolbox loaded. Opening technologies…",
            stack: "Toolbox loaded. Opening technologies…",
            cv: "Professional background loaded…",
            contact: "Contact: alim.alassane1@gmail.com · +229 01 66 63 12 83",
          };

    if (action === "clear") {
      setShellHistory([]);
      setShellInput("");
      return;
    }

    setShellHistory((previous) => [
      ...previous.slice(-2),
      {
        command: entered,
        output:
          responses[action] ??
          translate(locale, `Commande inconnue : "${entered}". Essayez help pour voir les commandes.`, `Unknown command: "${entered}". Type help to see available commands.`),
      },
    ]);
    setShellInput("");

    if (routes[action]) openApp(routes[action]);
  }

  return (
    <main className="os-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="system-bar">
        <a className="brand-lockup" href="#" aria-label="Accueil Alim OS">
          <LogoMark />
          <span>ALIM<span className="brand-light">.OS</span></span>
        </a>
        <div className="system-center">
          <span className="system-indicator"><i /> {translate(locale, "SYSTÈME OPÉRATIONNEL", "SYSTEM ONLINE")}</span>
          <span className="system-divider">/</span>
          <span>{translate(locale, "COLLABORATION INTERNATIONALE", "INTERNATIONAL COLLABORATION")}</span>
        </div>
        <div className="system-actions">
          <div className="language-toggle" role="group" aria-label={translate(locale, "Choisir la langue", "Choose language")}>
            <button type="button" aria-pressed={locale === "fr"} onClick={() => changeLocale("fr")}>FR</button>
            <span />
            <button type="button" aria-pressed={locale === "en"} onClick={() => changeLocale("en")}>EN</button>
          </div>
          <a className="top-contact" href="mailto:alim.alassane1@gmail.com">
          <span>{translate(locale, "ME CONTACTER", "LET'S TALK")}</span>
          <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <aside className="side-rail" aria-label={translate(locale, "Applications", "Applications")}>
        <div className="rail-top">
          <button className="rail-button rail-active" onClick={() => setActiveApp(null)} aria-label={translate(locale, "Accueil", "Home")}>
            <Monitor size={18} />
          </button>
          <span className="rail-separator" />
          <button className="rail-button" onClick={() => openApp("about")} aria-label={translate(locale, "À propos", "About")}>
            <UserRound size={18} />
          </button>
          <button className="rail-button" onClick={() => openApp("work")} aria-label={translate(locale, "Projets", "Projects")}>
            <FolderKanban size={18} />
          </button>
          <button className="rail-button" onClick={() => openApp("stack")} aria-label={translate(locale, "Technologies", "Technologies")}>
            <Code2 size={18} />
          </button>
          <button className="rail-button" onClick={() => openApp("cv")} aria-label={translate(locale, "Parcours", "Experience")}>
            <BriefcaseBusiness size={18} />
          </button>
        </div>
        <div className="rail-bottom">
          <button className="rail-button terminal-rail" onClick={() => openApp("terminal")} aria-label={translate(locale, "Ouvrir le terminal", "Open terminal")}>
            <Terminal size={18} />
          </button>
          <div className="rail-avatar">AA</div>
        </div>
      </aside>

      <div className="desktop">
        <div className="workspace">
          <section className="hero-panel">
            <div className="hero-copy">
              <div className="welcome-label">
                <Sparkles size={14} />
                <span>{translate(locale, "PROJETS À PORTÉE INTERNATIONALE · IMPACT LOCAL", "INTERNATIONAL PROJECTS · LOCAL IMPACT")}</span>
              </div>
              <p className="hero-overline">{translate(locale, "DÉVELOPPEUR WEB FULL STACK", "FULL-STACK WEB DEVELOPER")} <span>·</span> {translate(locale, "COLLABORATION INTERNATIONALE", "INTERNATIONAL COLLABORATION")}</p>
              <h1>
                {translate(locale, "Des plateformes", "Digital products")}
                <br />
                <span>{translate(locale, "conçues pour", "built to create")}</span>
                <br />
                <span className="hero-emphasis">{translate(locale, "avoir de l'impact.", "real-world impact.")}</span>
              </h1>
              <p className="hero-description">
                {translate(locale, "Je suis ", "I'm ")}<strong>Abdel-Alim Alassane</strong>
                {translate(locale, ", développeur full stack. De la logistique internationale aux services publics, je transforme des besoins métier en plateformes numériques concrètes.", ", a full-stack developer. From cross-border logistics to public services, I turn business needs into practical digital platforms.")}
              </p>
              <div className="hero-actions">
                <button className="primary-action" onClick={() => openApp("work")}>
                  {translate(locale, "Découvrir les projets", "Explore selected work")} <ArrowUpRight size={16} />
                </button>
                <button className="text-action" onClick={() => openApp("about")}>
                  {translate(locale, "Mon parcours", "My background")} <ArrowDownRight size={15} />
                </button>
              </div>
              <div className="hero-metadata">
                <span><Globe2 size={14} /> {translate(locale, "DISPONIBLE À DISTANCE", "REMOTE AVAILABLE")}</span>
                <span className="metadata-divider" />
                <span>{translate(locale, "03 INSTITUTIONS PUBLIQUES", "03 PUBLIC INSTITUTIONS")}</span>
              </div>
            </div>
            <div className="portrait-stage">
              <div className="portrait-index">
                <span>IDENTITÉ / 001</span>
                <span>AA — 2026</span>
              </div>
              <div className="portrait-orbit portrait-orbit-one" />
              <div className="portrait-orbit portrait-orbit-two" />
              <div className="portrait-glow" />
              <div className="portrait-frame">
                <Image
                  src="/abdel-alim.jpg"
                  alt={translate(locale, "Portrait d'Abdel-Alim Alassane", "Portrait of Abdel-Alim Alassane")}
                  fill
                  priority
                  sizes="(max-width: 760px) 70vw, 420px"
                  className="portrait-image"
                />
                <div className="portrait-overlay" />
                <div className="portrait-coordinates">
                  <span>REMOTE</span>
                  <span>WORLDWIDE</span>
                </div>
                <div className="portrait-corner corner-tl" />
                <div className="portrait-corner corner-br" />
              </div>
              <div className="float-card float-card-role">
                <span className="float-icon"><Code2 size={16} /></span>
                <span><b>FULL STACK</b><small>{translate(locale, "DÉVELOPPEUR WEB", "WEB DEVELOPER")}</small></span>
              </div>
              <div className="float-card float-card-location">
                <span className="location-pulse" />
                <span><b>{translate(locale, "DISPONIBLE À DISTANCE", "REMOTE AVAILABLE")}</b><small>{translate(locale, "CONNECTÉ AU MONDE", "WORKING WORLDWIDE")}</small></span>
              </div>
              <span className="portrait-stamp">{translate(locale, "CRÉER", "BUILD")}<br />·<br />{translate(locale, "CONNECTER", "CONNECT")}</span>
            </div>
            <div className="hero-count">01 <span>/ 05</span></div>
          </section>

          <section className="featured-section" data-reveal>
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span>02</span><span>{translate(locale, "PROJETS À FORT IMPACT", "HIGH-IMPACT PROJECTS")}</span></div>
                <h2>{translate(locale, "De l'international", "From international")}<br /><span>{translate(locale, "au service public.", "to public service.")}</span></h2>
              </div>
            </div>
            <ProjectGrid locale={locale} />
          </section>

          <section className="quick-launch" aria-label={translate(locale, "Accès rapide", "Quick access")}>
            <div className="section-kicker">
              <span>03</span>
              <span>{translate(locale, "EXPLORER MON ESPACE", "EXPLORE MY WORKSPACE")}</span>
            </div>
            <div className="launch-grid">
              <button className="launch-card" onClick={() => openApp("about")}>
                <span className="launch-icon launch-icon-mint"><UserRound size={19} /></span>
                <span className="launch-copy"><b>{translate(locale, "À propos", "About")}</b><small>{translate(locale, "Qui je suis", "Who I am")}</small></span>
                <ArrowUpRight className="launch-arrow" size={15} />
              </button>
              <button className="launch-card" onClick={() => openApp("work")}>
                <span className="launch-icon launch-icon-blue"><FolderKanban size={19} /></span>
                <span className="launch-copy"><b>{translate(locale, "Projets", "Projects")}</b><small>{translate(locale, "Ce que je construis", "What I build")}</small></span>
                <ArrowUpRight className="launch-arrow" size={15} />
              </button>
              <button className="launch-card" onClick={() => openApp("stack")}>
                <span className="launch-icon launch-icon-violet"><Command size={19} /></span>
                <span className="launch-copy"><b>{translate(locale, "Technologies", "Technologies")}</b><small>{translate(locale, "Mes outils de travail", "Tools I work with")}</small></span>
                <ArrowUpRight className="launch-arrow" size={15} />
              </button>
              <button className="launch-card" onClick={() => openApp("cv")}>
                <span className="launch-icon launch-icon-orange"><FileText size={19} /></span>
                <span className="launch-copy"><b>{translate(locale, "Mon parcours", "My background")}</b><small>{translate(locale, "Expériences & formation", "Experience & education")}</small></span>
                <ArrowUpRight className="launch-arrow" size={15} />
              </button>
            </div>
          </section>

          <section className="client-proof" data-reveal>
            <div className="client-proof-heading">
              <p className="eyebrow">{translate(locale, "PROJETS COMMANDÉS PAR DES INSTITUTIONS PUBLIQUES", "PUBLIC-SECTOR COMMISSIONS")}</p>
              <p>{translate(locale, "Des plateformes conçues pour des acteurs qui comptent à l'échelle nationale.", "Digital platforms built for institutions with nationwide reach.")}</p>
            </div>
            <div className="client-proof-list" aria-label={translate(locale, "Institutions partenaires", "Public-sector partners")}>
              <div className="client-wordmark"><span>LA POSTE</span><strong>{translate(locale, "DU BÉNIN", "OF BENIN")}</strong></div>
              <div className="client-wordmark"><span>{translate(locale, "LOTERIE", "NATIONAL")}</span><strong>{translate(locale, "NATIONALE DU BÉNIN", "LOTTERY OF BENIN")}</strong></div>
              <div className="client-wordmark"><span>{translate(locale, "MINISTÈRE DU", "MINISTRY OF")}</span><strong>{translate(locale, "TOURISME · CULTURE · ARTS", "TOURISM · CULTURE · ARTS")}</strong></div>
            </div>
          </section>

          <section className="shell-showcase" data-reveal>
            <div className="shell-intro">
              <div className="section-kicker">
                <span>04</span>
                <span>ALIM SHELL / {translate(locale, "INTERFACE PERSONNELLE", "PERSONAL INTERFACE")}</span>
              </div>
              <h2>
                {translate(locale, "Mon travail,", "My work,")}
                <br />
                <span>{translate(locale, "à portée de commande.", "one command away.")}</span>
              </h2>
              <p>
                {translate(locale, "Plus qu'un portfolio à parcourir : une console interactive pour découvrir les projets, les clients et les résultats. Choisissez une commande ou tapez la vôtre.", "More than a portfolio to browse: an interactive console for exploring projects, clients and outcomes. Choose a command or type your own.")}
              </p>
              <div className="shell-shortcuts" aria-label={translate(locale, "Commandes suggérées", "Suggested commands")}>
                {["help", "projects", "skills", "cv"].map((item) => (
                  <button
                    className="shell-shortcut"
                    key={item}
                    onClick={() => runShellCommand(item)}
                  >
                    <span>›</span> {item}
                  </button>
                ))}
              </div>
              <div className="shell-legend">
                <span><i /> {translate(locale, "PRÊT À EXPLORER", "READY TO EXPLORE")}</span>
                <span>{translate(locale, "APPUYEZ SUR ENTRÉE", "PRESS ENTER")} ↵</span>
              </div>
            </div>
            <div className="showcase-terminal">
              <div className="showcase-terminal-head">
                <div className="terminal-dots"><i /><i /><i /></div>
                <span><Terminal size={14} /> ALIM.SHELL</span>
                <span className="terminal-head-status"><i /> LIVE</span>
              </div>
              <div className="showcase-terminal-body">
                <div className="terminal-identity">
                  <div className="terminal-avatar">AA</div>
                  <div>
                    <p className="terminal-name">ABDEL-ALIM ALASSANE</p>
                    <p className="terminal-system">{translate(locale, "DÉVELOPPEUR FULL STACK · INTERNATIONAL", "FULL-STACK DEVELOPER · INTERNATIONAL")}</p>
                  </div>
                </div>
                <div className="shell-greeting">
                  <span className="shell-time">[SYSTEM]</span>
                  <span>{translate(locale, "Bienvenue dans mon univers numérique.", "Welcome to my digital workspace.")}</span>
                </div>
                <div className="shell-greeting">
                  <span className="shell-time">[HINT]</span>
                  <span>{translate(locale, "Tapez ", "Type ")}<b>help</b>{translate(locale, " pour découvrir les commandes.", " to explore available commands.")}</span>
                </div>
                <div className="shell-history" aria-live="polite">
                  {shellHistory.map((entry, index) => (
                    <div className="shell-history-entry" key={`${entry.command}-${index}`}>
                      <p><span>alim@world</span>:~$ {entry.command}</p>
                      <p className="shell-output">{entry.output}</p>
                    </div>
                  ))}
                </div>
                <form
                  className="showcase-shell-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    runShellCommand(shellInput);
                  }}
                >
                  <label htmlFor="showcase-shell-input">
                    <span>alim@world</span>:~$
                  </label>
                  <input
                    id="showcase-shell-input"
                    value={shellInput}
                    onChange={(event) => setShellInput(event.target.value)}
                    placeholder={translate(locale, "écrivez une commande…", "enter a command…")}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <button type="submit" aria-label={translate(locale, "Exécuter la commande", "Run command")}>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </div>
              <div className="terminal-bottom-bar">
                <span>UTF-8</span>
                <span>{translate(locale, "NŒUD INTERNATIONAL", "INTERNATIONAL NODE")} <i /></span>
                <span>{translate(locale, "INTERACTIF", "INTERACTIVE")}</span>
              </div>
            </div>
          </section>

          <section className="bottom-panel" data-reveal>
            <div className="bottom-about">
              <div className="section-kicker"><span>05</span><span>{translate(locale, "LA SUITE S'ÉCRIT ENSEMBLE", "LET'S BUILD WHAT'S NEXT")}</span></div>
              <h2>{translate(locale, "Un défi à relever ?", "A challenge to solve?")}<br /><span>{translate(locale, "Parlons résultats.", "Let's talk outcomes.")}</span></h2>
              <p>{translate(locale, "Parlons de vos objectifs, de votre prochaine plateforme ou d'une collaboration internationale.", "Let's discuss your goals, your next platform or an international collaboration.")}</p>
              <a className="primary-action contact-action" href="mailto:alim.alassane1@gmail.com">
                {translate(locale, "Échanger sur votre projet", "Discuss your project")} <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="contact-card">
              <span className="contact-card-label">{translate(locale, "CONTACT PROFESSIONNEL", "PROFESSIONAL CONTACT")}</span>
              <a href="mailto:alim.alassane1@gmail.com"><Mail size={17} /> alim.alassane1@gmail.com <ArrowUpRight size={14} /></a>
              <a href="tel:+2290166631283"><Phone size={17} /> +229 01 66 63 12 83 <ArrowUpRight size={14} /></a>
              <div className="contact-card-foot"><span><i /> {translate(locale, "RÉPONSE PAR E-MAIL", "EMAIL-BASED CONTACT")}</span><span>GMT+1</span></div>
            </div>
          </section>

          <footer className="site-footer">
            <span>© 2026 ABDEL-ALIM ALASSANE</span>
            <span>{translate(locale, "CONÇU POUR LE MONDE", "BUILT FOR THE WORLD")} <span className="footer-star">✳</span> {translate(locale, "PARTOUT", "EVERYWHERE")}</span>
            <a href="mailto:alim.alassane1@gmail.com">{translate(locale, "PARLONS-EN", "LET'S TALK")} <ArrowUpRight size={13} /></a>
          </footer>
        </div>
      </div>
      {activeApp && <AppWindow app={activeApp} locale={locale} onClose={() => setActiveApp(null)} />}
    </main>
  );
}
