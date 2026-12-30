"use client";

import Image from "next/image";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  BriefcaseBusiness,
  ChevronRight,
  CircleUserRound,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  FolderGit2,
  Gauge,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Search,
  Settings,
  ShieldBan,
  TerminalSquare,
  Watch,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import {
  capabilityStages,
  careerEntries,
  caseStudies,
  contactInvite,
  courseBadges,
  engineeringRoots,
  impactMetrics,
  sideApps,
  type SideApp,
} from "@/lib/portfolio-data";
import {
  articleSlugFromPath,
  caseStudyArticles,
  isCaseStudySlug,
  loadCaseStudyArticle,
  type CaseStudySlug,
} from "@/components/case-studies";
import styles from "./AdamOS.module.css";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from "react";

type AppKey =
  | "work"
  | "systems"
  | "about"
  | "lab"
  | "evalgate"
  | "appblocker"
  | "gomall"
  | "cv"
  | "contact"
  | "search"
  | "terminal";

type AppDefinition = {
  key: AppKey;
  label: string;
  title: string;
  icon: LucideIcon;
  badge?: string;
};

const sideAppIcons: Record<SideApp["id"], LucideIcon> = {
  evalgate: Gauge,
  appblocker: ShieldBan,
  gomall: Watch,
};

const sideAppById = Object.fromEntries(sideApps.map((app) => [app.id, app])) as Record<
  SideApp["id"],
  SideApp
>;

const apps: AppDefinition[] = [
  { key: "work", label: "WORK", title: "Selected work", icon: BriefcaseBusiness, badge: String(caseStudies.length) },
  { key: "systems", label: "SYSTEMS", title: "Systems", icon: Settings },
  { key: "about", label: "ABOUT", title: "About Adam", icon: CircleUserRound },
  { key: "lab", label: "LAB", title: "The lab", icon: FlaskConical },
  ...sideApps.map((app) => ({
    key: app.id as AppKey,
    label: app.label,
    title: app.title,
    icon: sideAppIcons[app.id],
  })),
  { key: "cv", label: "CV", title: "Résumé", icon: FileText },
  { key: "contact", label: "CONTACT", title: "Contact", icon: Mail },
];

const appByKey = Object.fromEntries(
  [...apps, { key: "search", label: "SEARCH", title: "Search", icon: Search }, { key: "terminal", label: "TERMINAL", title: "Terminal", icon: TerminalSquare }]
    .map((app) => [app.key, app]),
) as Record<AppKey, AppDefinition>;

function appFromHash(): AppKey | null {
  const key = window.location.hash.replace("#", "") as AppKey;
  return key in appByKey ? key : null;
}

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function osHomePath() {
  return window.location.pathname.startsWith("/adam-os") ? "/adam-os/" : "/";
}

export default function AdamOS({
  articleSlug,
  articleTitle,
  articleSummary,
  children,
}: {
  articleSlug?: string;
  articleTitle?: string;
  articleSummary?: string;
  children?: ReactNode;
} = {}) {
  const initialArticle = articleSlug && isCaseStudySlug(articleSlug) ? articleSlug : null;
  const [activeApp, setActiveApp] = useState<AppKey | null>(initialArticle ? "work" : null);
  const [activeArticle, setActiveArticle] = useState<CaseStudySlug | null>(initialArticle);
  const [loadedArticle, setLoadedArticle] = useState<{ slug: CaseStudySlug; Body: ComponentType } | null>(null);
  const [closing, setClosing] = useState(false);
  const [booting, setBooting] = useState(!initialArticle);
  const [origin, setOrigin] = useState({ x: "50vw", y: "50vh" });
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const homeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const pushedDepth = useRef(0);
  const homePathRef = useRef("/");
  const homeInert = booting || Boolean(activeApp);
  const providedArticle = Boolean(children) && activeArticle === initialArticle;

  const closeApp = useCallback(() => {
    if (!activeApp || closing) return;
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      pushedDepth.current = 0;
      window.history.replaceState({ adamOs: "home" }, "", homePathRef.current);
      setActiveArticle(null);
      setActiveApp(null);
      setClosing(false);
    }, 360);
  }, [activeApp, closing]);

  const closeArticle = useCallback(() => {
    if (!activeArticle) return;
    if (pushedDepth.current > 0 && articleSlugFromPath(window.location.pathname)) {
      window.history.back();
      return;
    }
    setActiveArticle(null);
    window.history.replaceState({ adamOs: "app", app: "work" }, "", `${homePathRef.current}#work`);
  }, [activeArticle]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seenBoot = window.sessionStorage.getItem("adam-os-booted");
    const delay = reduceMotion || seenBoot ? 80 : 1050;
    const boot = window.setTimeout(() => {
      setBooting(false);
      window.sessionStorage.setItem("adam-os-booted", "true");
    }, delay);

    homePathRef.current = articleSlugFromPath(window.location.pathname) ? osHomePath() : window.location.pathname;

    const pathArticle = articleSlugFromPath(window.location.pathname);
    const initialKey = appFromHash();
    if (pathArticle) {
      setActiveApp("work");
      setActiveArticle(pathArticle);
    } else if (initialKey) {
      setActiveApp(initialKey);
      window.history.replaceState({ adamOs: "entry", app: initialKey }, "", `#${initialKey}`);
    } else {
      window.history.replaceState({ adamOs: "home" }, "", window.location.pathname + window.location.search);
    }

    const syncFromHistory = () => {
      const slug = articleSlugFromPath(window.location.pathname);
      const key = slug ? "work" : appFromHash();
      setClosing(false);
      setActiveArticle(slug);
      setActiveApp(key);
      pushedDepth.current = key ? Math.max(0, pushedDepth.current - 1) : 0;
    };
    window.addEventListener("popstate", syncFromHistory);

    return () => {
      window.clearTimeout(boot);
      window.removeEventListener("popstate", syncFromHistory);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (homeRef.current) homeRef.current.inert = homeInert;
  }, [homeInert]);

  useEffect(() => {
    if (!activeApp) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (activeArticle) closeArticle();
        else closeApp();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeApp, activeArticle, closeApp, closeArticle]);

  useEffect(() => {
    if (!activeApp || closing || activeApp === "search") return;
    headingRef.current?.focus();
  }, [activeApp, activeArticle, closing]);

  useEffect(() => {
    if (!activeArticle || providedArticle) return;
    let cancelled = false;
    void loadCaseStudyArticle(activeArticle).then((mod) => {
      if (!cancelled) setLoadedArticle({ slug: activeArticle, Body: mod.default });
    });
    return () => {
      cancelled = true;
    };
  }, [activeArticle, providedArticle]);

  useEffect(() => {
    viewportRef.current?.scrollTo(0, 0);
  }, [activeArticle]);

  useEffect(() => {
    if (activeApp || booting) return;
    const stored = window.sessionStorage.getItem("adam-os-return");
    const target =
      returnFocusRef.current ??
      (stored
        ? homeRef.current?.querySelector<HTMLElement>(`[data-icon="${stored}"], [data-dock="${stored}"]`)
        : null);
    if (!target) return;
    returnFocusRef.current = null;
    const restore = () => {
      target.focus();
      if (document.activeElement === target) {
        window.sessionStorage.removeItem("adam-os-return");
      }
    };
    const frame = window.requestAnimationFrame(restore);
    const retry = window.setTimeout(restore, 120);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(retry);
    };
  }, [activeApp, booting]);

  const openApp = (key: AppKey, trigger?: HTMLElement) => {
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      setOrigin({ x: `${rect.left + rect.width / 2}px`, y: `${rect.top + rect.height / 2}px` });
      if (homeRef.current?.contains(trigger)) {
        returnFocusRef.current = trigger;
        window.sessionStorage.setItem(
          "adam-os-return",
          trigger.getAttribute("data-icon") || trigger.getAttribute("data-dock") || "",
        );
      }
    } else {
      setOrigin({ x: "50vw", y: "50vh" });
    }
    if (!returnFocusRef.current) {
      const stored = window.sessionStorage.getItem("adam-os-return");
      returnFocusRef.current =
        homeRef.current?.querySelector<HTMLElement>(
          `[data-icon="${key}"], [data-dock="${key}"], [data-icon="${stored}"], [data-dock="${stored}"]`,
        ) ?? null;
    }
    setClosing(false);
    setActiveApp(key);
    if (window.location.hash !== `#${key}` || articleSlugFromPath(window.location.pathname)) {
      window.history.pushState({ adamOs: "app", app: key }, "", `${homePathRef.current}#${key}`);
      pushedDepth.current += 1;
    }
    setActiveArticle(null);
  };

  const openArticle = (slug: CaseStudySlug) => {
    setClosing(false);
    setActiveApp("work");
    setActiveArticle(slug);
    const path = `/work/${slug}/`;
    if (window.location.pathname !== path) {
      window.history.pushState({ adamOs: "article", article: slug }, "", path);
      pushedDepth.current += 1;
    }
  };

  const screenStyle = {
    "--launch-x": origin.x,
    "--launch-y": origin.y,
  } as CSSProperties;

  return (
    <main className={styles.os} aria-label="Adam.OS portfolio">
      <a className={styles.skipLink} href={activeApp ? "#adam-os-app" : "#adam-os-apps"}>
        {activeApp ? "Skip to app" : "Skip to apps"}
      </a>
      <nav className={styles.articleIndex} aria-label="Case study articles">
        {caseStudies.map((study) =>
          study.article ? (
            <a key={study.id} href={study.article.path} tabIndex={-1}>
              {study.article.label}
            </a>
          ) : null,
        )}
      </nav>

      <div className={`${styles.bootScreen} ${booting ? styles.bootVisible : styles.bootHidden}`} aria-hidden={!booting}>
        <div className={styles.bootMark}>AC</div>
        <strong>Adam.OS</strong>
        <span className={styles.bootTrack}><i /></span>
      </div>

      <div
        ref={homeRef}
        className={`${styles.homeScreen} ${booting ? "" : styles.homeReady}`}
        aria-hidden={homeInert ? true : undefined}
      >
        <StatusBar />

        <aside className={styles.lockNote}>
          <strong>Adam Creed</strong>
          <span>Technical Lead & AI Engineer</span>
        </aside>

        <section id="adam-os-apps" className={styles.appGrid} aria-label="Portfolio apps">
          {apps.map((app, index) => (
            <AppIcon key={app.key} app={app} index={index} onOpen={openApp} />
          ))}
        </section>

        <nav className={styles.dock} aria-label="Adam.OS dock">
          <DockButton label="SEARCH" icon={Search} onClick={(button) => openApp("search", button)} />
          <DockButton label="TERMINAL" icon={TerminalSquare} onClick={(button) => openApp("terminal", button)} />
        </nav>
      </div>

      {activeApp && (
        <section
          key={activeApp}
          id="adam-os-app"
          className={`${styles.appScreen} ${closing ? styles.appClosing : ""}`}
          style={screenStyle}
          data-app={activeApp}
          aria-label={`${appByKey[activeApp].title} app`}
        >
          <AppChrome
            title={activeArticle ? (articleTitle && activeArticle === initialArticle ? articleTitle : caseStudyArticles[activeArticle].title) : appByKey[activeApp].title}
            backLabel={activeArticle ? "Work" : "Home"}
            headingRef={headingRef}
            onClose={activeArticle ? closeArticle : closeApp}
          />
          <div ref={viewportRef} className={styles.appViewport}>
            <AppContent
              app={activeApp}
              openApp={openApp}
              article={activeArticle}
              articleSummary={activeArticle ? (articleSummary && activeArticle === initialArticle ? articleSummary : caseStudyArticles[activeArticle].summary) : undefined}
              articleBody={
                activeArticle
                  ? providedArticle
                    ? children
                    : loadedArticle?.slug === activeArticle
                      ? <loadedArticle.Body />
                      : <p>Opening case study…</p>
                  : null
              }
              onOpenArticle={openArticle}
            />
          </div>
          <button className={styles.homeIndicator} type="button" onClick={closeApp} aria-label="Return to Adam.OS home" />
        </section>
      )}
    </main>
  );
}

function LiveClock() {
  const [time, setTime] = useState("9:41");

  useEffect(() => {
    const formatTime = () =>
      setTime(new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit" }).format(new Date()));
    formatTime();
    const clock = window.setInterval(formatTime, 30_000);
    return () => window.clearInterval(clock);
  }, []);

  return <time>{time}</time>;
}

function StatusBar() {
  return (
    <div className={styles.statusBar} aria-label="Adam.OS status">
      <strong>Adam.OS</strong>
      <LiveClock />
      <span className={styles.statusIcons} aria-hidden="true">
        <Wifi size={17} strokeWidth={2.8} />
        <i className={styles.battery}><i /></i>
      </span>
    </div>
  );
}

function AppIcon({ app, index, onOpen }: { app: AppDefinition; index: number; onOpen: (key: AppKey, trigger?: HTMLElement) => void }) {
  const Icon = app.icon;
  return (
    <button
      type="button"
      className={styles.appIconButton}
      data-icon={app.key}
      style={{ "--icon-index": index } as CSSProperties}
      onClick={(event) => onOpen(app.key, event.currentTarget)}
      aria-label={`Open ${app.title}`}
    >
      <span className={styles.appIcon}>
        <span className={styles.iconShine} />
        <Icon aria-hidden="true" />
        {app.badge && <span className={styles.badge}>{app.badge}</span>}
      </span>
      <span className={styles.appLabel}>{app.label}</span>
    </button>
  );
}

function DockButton({ label, icon: Icon, onClick }: { label: string; icon: LucideIcon; onClick: (button: HTMLButtonElement) => void }) {
  return (
    <button type="button" className={styles.dockButton} data-dock={label.toLowerCase()} onClick={(event) => onClick(event.currentTarget)}>
      <span><Icon aria-hidden="true" /><i /></span>
      <strong>{label}</strong>
    </button>
  );
}

function AppChrome({
  title,
  backLabel,
  headingRef,
  onClose,
}: {
  title: string;
  backLabel: string;
  headingRef: RefObject<HTMLHeadingElement>;
  onClose: () => void;
}) {
  return (
    <header className={styles.appChrome}>
      <div className={styles.appStatus}>
        <span>Adam.OS</span><LiveClock /><span aria-hidden="true">100%</span>
      </div>
      <div className={styles.appNavigation}>
        <button type="button" onClick={onClose}><ArrowLeft size={18} aria-hidden="true" /> {backLabel}</button>
        <h1 ref={headingRef} tabIndex={-1}>{title}</h1>
        <span aria-hidden="true" />
      </div>
    </header>
  );
}

function AppContent({
  app,
  openApp,
  article,
  articleSummary,
  articleBody,
  onOpenArticle,
}: {
  app: AppKey;
  openApp: (key: AppKey, trigger?: HTMLElement) => void;
  article: CaseStudySlug | null;
  articleSummary?: string;
  articleBody: ReactNode;
  onOpenArticle: (slug: CaseStudySlug) => void;
}) {
  if (app === "work") return <WorkApp article={article} summary={articleSummary} body={articleBody} onOpenArticle={onOpenArticle} />;
  if (app === "systems") return <SystemsApp />;
  if (app === "about") return <AboutApp />;
  if (app === "lab") return <LabApp />;
  if (app === "evalgate" || app === "appblocker" || app === "gomall") {
    return <SideProjectApp app={sideAppById[app]} />;
  }
  if (app === "cv") return <CvApp />;
  if (app === "contact") return <ContactApp />;
  if (app === "search") return <SearchApp onOpen={openApp} />;
  return <TerminalApp onOpen={openApp} />;
}

function WorkApp({
  article,
  summary,
  body,
  onOpenArticle,
}: {
  article: CaseStudySlug | null;
  summary?: string;
  body: ReactNode;
  onOpenArticle: (slug: CaseStudySlug) => void;
}) {
  if (article) {
    return (
      <article className={`${styles.contentShell} ${styles.articleReader}`}>
        <header>
          <span>Engineering case study</span>
          <p>{summary}</p>
        </header>
        {body}
      </article>
    );
  }

  return (
    <div className={styles.contentShell}>
      <AppIntro eyebrow={`${caseStudies.length} shipped systems`} title="Engineering that survives contact with reality." copy="Production systems, applied AI and independent products—each grounded in a customer problem I scoped with transport operators and carried through to production." />
      <div className={styles.caseList}>
        {caseStudies.map((study, index) => (
          <article className={styles.caseStudy} key={study.id}>
            <div className={styles.caseNumber}>{String(index + 1).padStart(2, "0")}</div>
            <div className={styles.caseCopy}>
              {study.appIcon && study.image && (
                <Image
                  className={`${styles.workAppIcon}${study.appIconMask === "alpha" ? ` ${styles.workAppIconAlpha}` : ` ${styles.workAppIconRounded}`}`}
                  src={study.image}
                  alt={study.imageAlt ?? ""}
                  width={52}
                  height={52}
                />
              )}
              <span>{study.category}</span>
              <h2>{study.title}</h2>
              <p>{study.summary}</p>
              <div className={styles.impactPlate}>
                <strong>{study.impact}</strong>
                <span>{study.impactLabel}</span>
              </div>
              <details>
                <summary>System details</summary>
                <p>{study.description}</p>
                <ul>{study.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
                <div className={styles.tagList}>{study.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
              </details>
              {study.article && (
                <a
                  className={styles.listLink}
                  href={study.article.path}
                  data-analytics-event="case_study_open"
                  data-analytics-case-study-id={study.id}
                  onClick={(event) => {
                    const slug = study.article?.path.split("/")[2];
                    if (!slug || !isCaseStudySlug(slug) || !isPlainClick(event)) return;
                    event.preventDefault();
                    onOpenArticle(slug);
                  }}
                >
                  {study.article.label}<ChevronRight size={17} aria-hidden="true" />
                </a>
              )}
              {!study.article && study.website && (
                <a
                  className={styles.listLink}
                  href={study.website}
                  target="_blank"
                  rel="noreferrer"
                  data-analytics-event="project_visit"
                  data-analytics-label={study.title}
                  data-analytics-case-study-id={study.id}
                >
                  {study.openSource ? "View on GitHub" : "Visit the project"}
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SystemsApp() {
  return (
    <div className={styles.contentShell}>
      <AppIntro eyebrow="System status · Operational" title="Architecture, reliability and delivery." copy="I work across the stack, but the thread is consistent: make the system observable, make failure recoverable, and make the engineering team stronger." />
      <section className={styles.metricBoard} aria-label="Selected impact">
        {impactMetrics.map((metric) => (
          <div key={metric.label}>
            <Activity size={18} aria-hidden="true" />
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>
      <section className={styles.capabilityList} aria-label="Capabilities">
        {capabilityStages.map((stage) => (
          <article key={stage.index}>
            <span>{stage.index}</span>
            <div><h2>{stage.title}</h2><p>{stage.description}</p><div className={styles.tagList}>{stage.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          </article>
        ))}
      </section>
    </div>
  );
}

function AboutApp() {
  return (
    <div className={styles.contentShell}>
      <AppIntro eyebrow="Melbourne, Australia" title="Hands-on technical leadership." copy="I lead engineering at FreightCyber while staying hands-on across web, mobile and backend. For transport operators, I am the primary technical point of contact—owning discovery directly with customers, scoping operational problems into production AI workflows, and staying with them through rollout and adoption." />
      <section className={styles.timeline} aria-label="Career history">
        {careerEntries.map((entry) => (
          <article key={`${entry.period}-${entry.role}`}>
            <time>{entry.period}</time><i aria-hidden="true" />
            <div><h2>{entry.role}</h2><strong>{entry.organisation}</strong>{entry.description && <p>{entry.description}</p>}</div>
          </article>
        ))}
      </section>
      <section className={styles.researchSection}>
        <div className={styles.sectionHeading}><BookOpen aria-hidden="true" /><div><span>Education and research</span><h2>MEngSc + BEng</h2></div></div>
        <p>Self-taught software engineer. Master of Engineering by Research and Bachelor of Electrical and Electronic Engineering · University College Cork, 2024. From that electrical engineering and embedded systems research background I keep picking up new technology and shipping it—FastMCP, LLM gateways, agentic workflows, Anthropic MCP and evals coursework, and products like ToothNotes.</p>
        {engineeringRoots.map((root) => (
          <article key={root.title}><span>{root.context}</span><h3>{root.title}</h3><p>{root.description}</p>{root.href && <a href={root.href} target="_blank" rel="noreferrer">{root.linkLabel}<ExternalLink size={15} aria-hidden="true" /></a>}</article>
        ))}
      </section>
    </div>
  );
}

function LabApp() {
  const products = caseStudies.filter((study) => study.category === "Independent product");
  return (
    <div className={styles.contentShell}>
      <AppIntro eyebrow="Experiments that shipped" title="The lab is where useful ideas become real products." copy="Independent products, research roots and certifications—the same habit of picking up new technology and shipping it, from FastMCP and LLM gateways to ToothNotes and Anthropic MCP coursework." />
      <section className={styles.labProducts}>
        {products.map((product) => (
          <article key={product.id}>
            {product.appIcon && product.image ? (
              <Image
                className={`${styles.labAppIcon}${product.appIconMask === "alpha" ? ` ${styles.labAppIconAlpha}` : ` ${styles.labAppIconRounded}`}`}
                src={product.image}
                alt={product.imageAlt ?? ""}
                width={72}
                height={72}
              />
            ) : (
              <FolderGit2 aria-hidden="true" />
            )}
            <span>
              {product.pastProject
                ? "Past project"
                : product.openSource
                  ? "Open source"
                  : "Independent product"}
            </span>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <strong>{product.impact} · {product.impactLabel}</strong>
            {product.website && (
              <a
                className={styles.listLink}
                href={product.website}
                target="_blank"
                rel="noreferrer"
                data-analytics-event="project_visit"
                data-analytics-label={product.title}
                data-analytics-case-study-id={product.id}
              >
                View on GitHub
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </section>
      <section className={styles.courseSection}>
        <h2>Courses and certifications</h2>
        <div>
          {courseBadges.map((badge) => (
            <a href={badge.href} target="_blank" rel="noreferrer" key={badge.title}>
              <Image src={badge.image} alt="" width={160} height={108} />
              <span>{badge.issuer}</span><strong>{badge.title}</strong><ExternalLink size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <a className={styles.primaryAction} href="https://github.com/amcreed1999" target="_blank" rel="noreferrer"><Github aria-hidden="true" /> View GitHub profile<ExternalLink size={16} aria-hidden="true" /></a>
    </div>
  );
}

function SideProjectApp({ app }: { app: SideApp }) {
  return (
    <div className={styles.contentShell}>
      <AppIntro
        eyebrow={app.status ?? "Open source"}
        title={app.title}
        copy={app.summary}
      />
      <section className={styles.sideAppDetail} aria-label={`${app.title} details`}>
        {app.image &&
          (app.appIcon ? (
            <Image
              className={`${styles.sideAppIcon} ${styles.sideAppIconRounded}`}
              src={app.image}
              alt={app.imageAlt ?? ""}
              width={96}
              height={96}
            />
          ) : (
            <figure className={styles.sideAppMedia}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={app.image} alt={app.imageAlt ?? ""} />
            </figure>
          ))}
        <p>{app.description}</p>
        <div className={styles.tagList}>
          {app.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <a
          className={styles.primaryAction}
          href={app.href}
          target="_blank"
          rel="noreferrer"
          data-analytics-event="project_visit"
          data-analytics-label={app.title}
          data-analytics-case-study-id={app.id}
        >
          <Github aria-hidden="true" />
          {app.linkLabel}
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}

function CvApp() {
  return (
    <div className={`${styles.contentShell} ${styles.cvShell}`}>
      <div className={styles.cvActions}>
        <div><span>Adam Creed</span><strong>Technical Lead & AI Engineer</strong></div>
        <a href="/Adam-Creed-Resume.pdf" download><Download aria-hidden="true" /> Download résumé</a>
      </div>
      <object className={styles.pdfViewer} data="/Adam-Creed-Resume.pdf" type="application/pdf" aria-label="Adam Creed résumé">
        <p>Your browser cannot display the résumé. <a href="/Adam-Creed-Resume.pdf" download>Download the PDF</a>.</p>
      </object>
    </div>
  );
}

function ContactApp() {
  return (
    <div className={`${styles.contentShell} ${styles.contactShell}`}>
      <div className={styles.contactPortrait}><span>AC</span><i aria-hidden="true" /></div>
      <span className={styles.contactLocation}><MapPin size={15} aria-hidden="true" /> {contactInvite.eyebrow}</span>
      <h2>{contactInvite.headline}</h2>
      <p>{contactInvite.supporting}</p>
      <div className={styles.contactActions}>
        <a href="mailto:amcreed99@gmail.com"><Mail aria-hidden="true" /><span>Email</span><strong>amcreed99@gmail.com</strong><ChevronRight aria-hidden="true" /></a>
        <a href="https://www.linkedin.com/in/adam-creed/" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn</span><strong>Adam Creed</strong><ChevronRight aria-hidden="true" /></a>
        <a href="https://github.com/amcreed1999" target="_blank" rel="noreferrer"><Github aria-hidden="true" /><span>GitHub</span><strong>@amcreed1999</strong><ChevronRight aria-hidden="true" /></a>
      </div>
    </div>
  );
}

function SearchApp({ onOpen }: { onOpen: (key: AppKey, trigger?: HTMLElement) => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const entries = [
      ...caseStudies.map((study) => ({ title: study.title, detail: study.summary, app: "work" as AppKey })),
      ...sideApps.map((app) => ({ title: app.title, detail: app.summary, app: app.id as AppKey })),
      ...capabilityStages.map((stage) => ({ title: stage.title, detail: stage.description, app: "systems" as AppKey })),
      ...careerEntries.map((entry) => ({ title: entry.role, detail: entry.organisation, app: "about" as AppKey })),
      { title: "Résumé", detail: "Download Adam's current CV", app: "cv" as AppKey },
      { title: "Contact Adam", detail: "Email, LinkedIn and GitHub", app: "contact" as AppKey },
    ];
    const needle = query.trim().toLowerCase();
    return needle ? entries.filter((entry) => `${entry.title} ${entry.detail}`.toLowerCase().includes(needle)) : entries.slice(0, 6);
  }, [query]);

  return (
    <div className={`${styles.contentShell} ${styles.searchShell}`}>
      <label htmlFor="adam-os-search">Search Adam.OS</label>
      <div className={styles.searchField}><Search aria-hidden="true" /><input id="adam-os-search" value={query} onChange={(event) => setQuery(event.target.value)} autoFocus placeholder="Projects, skills or experience" /></div>
      <span>{query ? `${results.length} results` : "Suggested"}</span>
      <div className={styles.searchResults}>
        {results.map((result) => (
          <button key={`${result.app}-${result.title}`} type="button" onClick={(event) => onOpen(result.app, event.currentTarget)}><strong>{result.title}</strong><span>{result.detail}</span><ChevronRight aria-hidden="true" /></button>
        ))}
        {results.length === 0 && <p>No match. Try “AWS”, “invoicing”, “leadership” or “résumé”.</p>}
      </div>
    </div>
  );
}

function TerminalApp({ onOpen }: { onOpen: (key: AppKey, trigger?: HTMLElement) => void }) {
  return (
    <div className={`${styles.contentShell} ${styles.terminalShell}`}>
      <div className={styles.terminalWindow}>
        <div className={styles.terminalTitle}><i /><i /><i /><span>adam@portfolio:~</span></div>
        <div className={styles.terminalBody}>
          <p><span>adam@portfolio:~$</span> whoami</p>
          <p>Adam Creed — Technical Lead & AI Engineer in Melbourne. Primary technical contact for FreightCyber’s transport operators.</p>
          <p><span>adam@portfolio:~$</span> ls</p>
          <div className={styles.commandList}>
            <button type="button" onClick={(event) => onOpen("work", event.currentTarget)}>work/</button>
            <button type="button" onClick={(event) => onOpen("systems", event.currentTarget)}>systems/</button>
            <button type="button" onClick={(event) => onOpen("about", event.currentTarget)}>about/</button>
            <button type="button" onClick={(event) => onOpen("lab", event.currentTarget)}>lab/</button>
            <button type="button" onClick={(event) => onOpen("evalgate", event.currentTarget)}>evalgate/</button>
            <button type="button" onClick={(event) => onOpen("appblocker", event.currentTarget)}>appblocker/</button>
            <button type="button" onClick={(event) => onOpen("gomall", event.currentTarget)}>gomall/</button>
            <button type="button" onClick={(event) => onOpen("contact", event.currentTarget)}>contact/</button>
          </div>
          <p><span>adam@portfolio:~$</span> cat principle.txt</p>
          <p>Own the customer problem from discovery through production AI workflows, rollout and adoption.</p>
          <p className={styles.cursorLine}><span>adam@portfolio:~$</span><i aria-hidden="true" /></p>
        </div>
      </div>
    </div>
  );
}

function AppIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <header className={styles.appIntro}><span>{eyebrow}</span><h2>{title}</h2><p>{copy}</p></header>;
}
