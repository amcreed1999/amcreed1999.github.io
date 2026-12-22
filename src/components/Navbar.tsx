"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Impact", href: "#impact", id: "impact" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Journey", href: "#journey", id: "journey" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const sections = ["top", ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const header = document.querySelector(".site-header");
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
      const hero = document.getElementById("top");
      setOverHero(hero ? window.scrollY < hero.offsetHeight - 76 : false);

      const marker = (header?.getBoundingClientRect().height ?? 0) + 24;
      let current = "top";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
      }
      setActive(scrollable > 0 && window.scrollY >= scrollable - 1 ? "contact" : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${overHero ? "is-over-hero" : ""}`}>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <nav
        className="nav-shell"
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (menuOpen && event.key === "Escape") {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
      >
        <a className="wordmark" href="#top" onClick={closeMenu}>
          <span>AC</span>
          <span>Adam Creed</span>
        </a>

        <div className="nav-controls">
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <div id="mobile-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "location" : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/Adam-Creed-Resume.pdf"
            download
            data-analytics-event="resume_download"
            data-analytics-label="Résumé from navigation"
          >
            Résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
