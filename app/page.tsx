import Image from "next/image";
import Link from "next/link";
import { company, kitchens, projects, benefits, workSteps, materials, faqs } from "@/app/data/content";
import { Footer, KitchenCard, SectionHeading, ConceptNotice, MobileContactBar } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { Reveal } from "@/app/components/reveal";
import { LeadForm } from "@/app/components/lead-form";
import { Quiz } from "@/app/components/quiz";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <span className="eyebrow hero-kicker">MEBELIKA <i /> ИНДИВИДУАЛЬНЫЕ КУХНИ</span>
            <h1>Кухни,<br />созданные<br /><em>для вашей жизни.</em></h1>
            <p className="hero-lead">Проектируем кухни, в которых эстетика сочетается с функциональностью. Учитываем ваш образ жизни, пространство и пожелания — от первой идеи до установки.</p>
            <div className="hero-actions"><Link className="button button-dark" href="#quiz">Рассчитать стоимость <span aria-hidden="true">↗</span></Link><Link className="text-link" href="#catalog">Смотреть кухни <span aria-hidden="true">↓</span></Link></div>
            <div className="hero-footnote"><span>01 / 05</span><span>Пространство для каждого дня</span></div>
          </div>
          <div className="hero-visual">
            <Image className="hero-image" src="/images/kitchen-hero.jpg" alt="Современная кухня MEBELIKA в тёплых нейтральных тонах с деревянным островом" fill sizes="(max-width: 700px) 100vw, 62vw" priority />
            <div className="hero-image-note"><span className="note-dot" /> Концепция · Soft minimalism</div>
            <span className="vertical-caption">ТЁПЛЫЕ ФАКТУРЫ · ЧИСТЫЕ ЛИНИИ</span>
          </div>
        </section>

        <div className="hero-benefits shell"><span>Индивидуальный дизайн</span><i /><span>Продуманная эргономика</span><i /><span>Профессиональная установка</span><span className="scroll-hint">ЛИСТАЙТЕ НИЖЕ <span aria-hidden="true">↓</span></span></div>

        <section className="manifesto section-pad" id="philosophy">
          <div className="shell manifesto-grid">
            <Reveal className="manifesto-copy"><span className="eyebrow">НАША ФИЛОСОФИЯ</span><h2>Больше,<br /><em>чем просто</em><br />кухня.</h2><p>Кухня — это место, где начинается утро, собирается семья и рождаются тёплые воспоминания. Мы создаём пространства, которые отражают ваш характер и делают каждый день комфортнее.</p><Link className="text-link" href="/about">Ближе познакомиться <span aria-hidden="true">↗</span></Link></Reveal>
            <Reveal className="manifesto-image-wrap"><div className="manifesto-image"><Image src="/images/kitchen-japandi.jpg" alt="Детали светлой кухни Japandi с натуральным деревом и камнем" fill sizes="(max-width: 700px) 88vw, 47vw" loading="lazy" /></div><div className="image-caption"><span>01 — 06</span><span>Тихая красота в повседневном</span></div></Reveal>
          </div>
        </section>

        <section className="catalog-section section-pad" id="catalog">
          <div className="shell">
            <Reveal><div className="section-topline"><SectionHeading kicker="КОЛЛЕКЦИЯ MEBELIKA" title="Найдите кухню<br />в своём стиле" text="От лаконичного минимализма до уютной современной классики." /><Link className="text-link desktop-only" href="/catalog">Все концепции <span aria-hidden="true">↗</span></Link></div></Reveal>
            <div className="home-kitchen-grid">{kitchens.slice(0, 3).map((kitchen, index) => <Reveal key={kitchen.slug} className="reveal-stagger"><KitchenCard kitchen={kitchen} index={index} /></Reveal>)}</div>
            <div className="catalog-bottom"><span>Выберите направление — мы адаптируем его под ваше пространство.</span><Link className="button button-outline" href="/catalog">Смотреть все кухни <span aria-hidden="true">↗</span></Link></div>
          </div>
        </section>

        <section className="benefits-section section-pad">
          <div className="shell benefits-layout">
            <Reveal><SectionHeading kicker="ПОЧЕМУ MEBELIKA" title="Продумано<br />до мелочей" text="Красота кухни начинается с того, как удобно ею пользоваться." /></Reveal>
            <div className="benefit-list">{benefits.map((benefit) => <Reveal key={benefit.number}><article className="benefit-item"><span className="benefit-number">{benefit.number}</span><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div><span className="benefit-symbol" aria-hidden="true">↗</span></article></Reveal>)}</div>
          </div>
        </section>

        <section className="materials-section section-pad" id="materials">
          <div className="shell">
            <Reveal><div className="section-topline materials-heading"><SectionHeading kicker="ПАЛИТРА И ФАКТУРЫ" title="Характер создают<br />детали" text="Поможем подобрать материалы, оттенки и фактуры, которые гармонично дополнят ваш интерьер." /></div></Reveal>
            <div className="materials-layout">
              <Reveal className="materials-main-image"><Image src="/images/materials.jpg" alt="Образцы дубового шпона, шалфейной эмали, камня и металлической фурнитуры" fill sizes="(max-width: 700px) 90vw, 54vw" loading="lazy" /><span className="material-image-label">MOODBOARD 01 / 04</span></Reveal>
              <div className="materials-list">{materials.map((material, index) => <Reveal key={material.title}><article className={`material-row material-${material.tone}`}><span className="material-index">0{index + 1}</span><div><h3>{material.title}</h3><p>{material.text}</p></div><span className="material-swatch" aria-hidden="true" /></article></Reveal>)}<p className="materials-footnote">Фактический ассортимент материалов настраивается владельцем сайта.</p></div>
            </div>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="shell">
            <Reveal><div className="section-topline"><SectionHeading kicker="ИДЕИ ДЛЯ ВАШЕГО ПРОСТРАНСТВА" title="Пространства,<br />в которых живут" text="Смотрите на решения, композиции и сочетания материалов — как отправную точку для своего проекта." /><Link className="text-link desktop-only" href="/projects">Все проекты <span aria-hidden="true">↗</span></Link></div></Reveal>
            <div className="project-mosaic">{projects.map((project, index) => <Reveal key={project.slug} className={`project-tile project-tile-${index}`}><Link href={`/projects/${project.slug}`} className="project-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 94vw, (max-width: 1100px) 48vw, 58vw" loading="lazy" /><span className="project-tag">ДИЗАЙН-КОНЦЕПЦИЯ</span><span className="project-open" aria-hidden="true">↗</span></Link><div className="project-meta"><div><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3><span>{project.style} · {project.layout}</span></div><span className="project-number">0{index + 1}</span></div></Reveal>)}</div>
            <ConceptNotice />
          </div>
        </section>

        <section className="steps-section section-pad" id="process">
          <div className="shell steps-layout">
            <Reveal><div className="steps-intro"><SectionHeading kicker="ПОНЯТНЫЙ ПРОЦЕСС" title="От первой идеи<br />до вашей кухни" text="Движемся вместе, обсуждая каждый важный выбор." /><Link className="text-link" href="#quiz">Начать с консультации <span aria-hidden="true">↗</span></Link></div></Reveal>
            <div className="steps-list">{workSteps.map((item) => <Reveal key={item.number}><article className="step-item"><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><i aria-hidden="true" /></article></Reveal>)}</div>
          </div>
        </section>

        <section className="quiz-section section-pad" id="quiz">
          <div className="shell quiz-layout"><Reveal className="quiz-intro"><span className="eyebrow">ВАША КУХНЯ НАЧИНАЕТСЯ ЗДЕСЬ</span><h2>Давайте создадим<br /><em>вашу идеальную</em><br />кухню.</h2><p>Ответьте на несколько вопросов, чтобы мы могли подготовить индивидуальное предложение.</p><div className="quiz-note"><span>↗</span><span>Без автоматических цен.<br />Только разговор по делу.</span></div></Reveal><Reveal className="quiz-panel"><Quiz /></Reveal></div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="shell about-layout"><Reveal className="about-photo"><Image src="/images/materials.jpg" alt="Подбор образцов материалов и фактур для кухни" fill sizes="(max-width: 700px) 90vw, 48vw" loading="lazy" /><span className="about-photo-label">ТАКТИЛЬНОСТЬ · ПРОПОРЦИИ · СВЕТ</span></Reveal><Reveal className="about-copy"><span className="eyebrow">О СТУДИИ</span><h2>Создаём кухни<br /><em>с вниманием</em><br />к вашей жизни.</h2><p>MEBELIKA — студия индивидуальных интерьерных решений для кухни. Мы соединяем любовь к дизайну и функциональным пространствам, чтобы кухня стала естественной частью дома и делала повседневную жизнь удобнее.</p><Link className="button button-outline" href="/about">О компании <span aria-hidden="true">↗</span></Link></Reveal></div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="shell faq-layout"><Reveal><SectionHeading kicker="ВОПРОСЫ И ОТВЕТЫ" title="Важно знать<br />до начала" text="Собрали ответы на вопросы, с которых обычно начинается разговор о кухне." /></Reveal><div className="faq-list">{faqs.map((faq, index) => <Reveal key={faq.question}><details className="faq-item"><summary><span className="faq-index">0{index + 1}</span><span>{faq.question}</span><i aria-hidden="true" /></summary><p>{faq.answer}</p></details></Reveal>)}</div></div>
        </section>

        <section className="final-cta section-pad" id="contact">
          <div className="shell final-cta-grid"><Reveal className="final-cta-copy"><span className="eyebrow">СЛЕДУЮЩИЙ ШАГ</span><h2>Ваша идеальная<br />кухня начинается<br /><em>с разговора.</em></h2><p>Расскажите нам о своих идеях, а мы поможем превратить их в продуманное интерьерное решение.</p><div className="final-contact-note">{company.phone ? <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone} ↗</a> : <span>Контактный телефон будет добавлен владельцем сайта.</span>}{company.city && <span>{company.city}</span>}</div></Reveal><Reveal className="final-form-wrap"><LeadForm source="final-cta" /></Reveal></div>
        </section>

        <section className="home-contact section-pad" id="contacts">
          <div className="shell home-contact-layout"><Reveal><SectionHeading kicker="НА СВЯЗИ" title="Давайте<br />знакомиться" text="Свяжитесь с нами удобным способом — или оставьте заявку, и мы продолжим разговор." /></Reveal><Reveal className="home-contact-data"><div className="contact-data-grid">{company.phone && <div><span className="eyebrow">ТЕЛЕФОН</span><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a></div>}{company.email && <div><span className="eyebrow">EMAIL</span><a href={`mailto:${company.email}`}>{company.email}</a></div>}{company.city && <div><span className="eyebrow">ГОРОД</span><span>{company.city}</span></div>}{company.address && <div><span className="eyebrow">АДРЕС</span><span>{company.address}</span></div>}{company.hours && <div><span className="eyebrow">РЕЖИМ РАБОТЫ</span><span>{company.hours}</span></div>}{company.telegram && <div><span className="eyebrow">TELEGRAM</span><a href={company.telegram} target="_blank" rel="noreferrer">Написать ↗</a></div>}{company.whatsapp && <div><span className="eyebrow">WHATSAPP</span><a href={company.whatsapp} target="_blank" rel="noreferrer">Написать ↗</a></div>}</div>{!company.phone && !company.email && !company.city && <p className="missing-contact">Контактные данные появятся здесь после настройки сайта владельцем компании.</p>}<Link className="text-link" href="/contacts">Все контакты <span aria-hidden="true">↗</span></Link></Reveal></div>
        </section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
