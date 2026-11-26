import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { company, type Kitchen } from "@/app/data/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <Link className="wordmark footer-wordmark" href="/">MEBELIKA<span>®</span></Link>
          <p className="footer-tagline">Кухни, созданные<br />для вашей жизни.</p>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Навигация</span>
          <Link href="/catalog">Кухни</Link><Link href="/projects">Проекты</Link><Link href="/about">О компании</Link><Link href="/contacts">Контакты</Link>
        </div>
        <div className="footer-column">
          <span className="eyebrow">Связаться</span>
          {company.phone && <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a>}
          {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
          {company.telegram && <a href={company.telegram} target="_blank" rel="noreferrer">Telegram ↗</a>}
          {company.whatsapp && <a href={company.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>}
          {!company.phone && !company.email && !company.telegram && !company.whatsapp && <span className="footer-note">Контакты появятся после настройки сайта</span>}
        </div>
        <div className="footer-column footer-cta-column">
          <span className="eyebrow">Начнём с разговора</span>
          <p>Расскажите, какой вы видите свою кухню.</p>
          <Link className="text-link" href="/#quiz">Обсудить проект <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} MEBELIKA</span>
        <span>Индивидуальные кухни</span>
        <Link href="/privacy">Политика конфиденциальности</Link>
      </div>
    </footer>
  );
}

export function SectionHeading({ kicker, title, text, light = false }: { kicker?: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      {kicker && <span className="eyebrow">{kicker}</span>}
      <h2>{title.split(/<br\s*\/?>/g).map((line, index) => <Fragment key={`${index}-${line}`}>{index > 0 && <br />}{line}</Fragment>)}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function KitchenCard({ kitchen, index = 0 }: { kitchen: Kitchen; index?: number }) {
  return (
    <article className={`kitchen-card kitchen-card-${index % 3}`}>
      <Link href={`/catalog/${kitchen.slug}`} className="kitchen-image-link" aria-label={`Подробнее: ${kitchen.title}`}>
        <div className="kitchen-card-image">
          <Image src={kitchen.image} alt={kitchen.imageAlt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 32vw" loading="lazy" />
          <span className="image-index">0{index + 1}</span>
          <span className="image-arrow" aria-hidden="true">↗</span>
        </div>
      </Link>
      <div className="kitchen-card-meta"><span>{kitchen.style}</span><span>Стоимость рассчитывается индивидуально</span></div>
      <h3><Link href={`/catalog/${kitchen.slug}`}>{kitchen.title}</Link></h3>
      <p>{kitchen.shortDescription}</p>
    </article>
  );
}

export function PageIntro({ kicker, title, description, image }: { kicker: string; title: string; description: string; image?: { src: string; alt: string } }) {
  return (
    <section className="page-intro shell">
      <div className="page-intro-copy">
        <span className="eyebrow">{kicker}</span>
        <h1>{title.split(/<br\s*\/?>/g).map((line, index) => <Fragment key={`${index}-${line}`}>{index > 0 && <br />}{line}</Fragment>)}</h1>
        <p>{description}</p>
      </div>
      {image && <div className="page-intro-image"><Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 700px) 100vw, 48vw" /></div>}
    </section>
  );
}

export function MobileContactBar() {
  return (
    <div className="mobile-contact-bar">
      {company.phone ? <a className="mobile-call" href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} aria-label={`Позвонить ${company.phone}`}>Позвонить</a> : <Link className="mobile-call" href="/contacts">Контакты</Link>}
      <Link className="mobile-calculate" href="/#quiz">Рассчитать кухню <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

export function ConceptNotice() {
  return <p className="concept-notice"><span aria-hidden="true">✳</span> Дизайн-концепция MEBELIKA · визуализация, не реализованный проект</p>;
}
