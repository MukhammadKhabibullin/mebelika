"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { company } from "@/app/data/content";

const navItems = [
  { label: "Кухни", href: "/catalog" },
  { label: "Проекты", href: "/projects" },
  { label: "Материалы", href: "/#materials" },
  { label: "О нас", href: "/about" },
  { label: "Контакты", href: "/contacts" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner shell">
        <Link className="wordmark" href="/" aria-label="MEBELIKA — на главную">MEBELIKA<span>®</span></Link>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Основная навигация">
          {navItems.map((item) => <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          <Link className="mobile-nav-cta" href="/#quiz" onClick={() => setMenuOpen(false)}>Рассчитать кухню <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="header-actions">
          {company.phone ? <a className="header-phone" href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a> : null}
          <Link className="button button-small button-dark header-cta" href="/#quiz">Рассчитать кухню <span aria-hidden="true">↗</span></Link>
          <button className={`menu-toggle${menuOpen ? " is-active" : ""}`} type="button" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
