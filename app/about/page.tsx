import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer, MobileContactBar, SectionHeading } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { Reveal } from "@/app/components/reveal";
import { benefits, workSteps } from "@/app/data/content";

export const metadata: Metadata = {
  title: "О компании",
  description: "MEBELIKA — индивидуальное проектирование кухонь с вниманием к эстетике, функциональности и вашему образу жизни.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-intro shell"><div className="page-intro-copy"><span className="eyebrow">О СТУДИИ MEBELIKA</span><h1>Кухни, созданные<br /><em>для вашей жизни.</em></h1><p>MEBELIKA — студия индивидуальных интерьерных решений для кухни. Мы объединяем внимание к дизайну и функциональности, чтобы пространство было красивым и удобным каждый день.</p></div><div className="page-intro-image"><Image src="/images/materials.jpg" alt="Образцы древесины, камня и матовых поверхностей для проекта кухни" fill priority sizes="(max-width: 700px) 100vw, 48vw" /></div></section>
        <section className="shell about-editorial"><Reveal className="about-editorial-image"><Image src="/images/kitchen-japandi.jpg" alt="Светлая кухня с натуральными материалами и спокойной композицией" fill sizes="(max-width: 700px) 90vw, 50vw" /></Reveal><Reveal className="about-editorial-copy"><span className="eyebrow">НАШ ПОДХОД</span><h2>Пространство,<br />которое понимает<br /><em>вас.</em></h2><p>Кухня должна поддерживать ваш ритм жизни, а не диктовать его. Поэтому проект начинается с разговора: о помещении, привычках, любимых материалах и сценариях каждого дня.</p><p>Мы продумываем композицию и эргономику, подбираем оттенки и фактуры, а затем сопровождаем проект на пути к установке. Каждое решение обсуждается индивидуально.</p><Link className="button button-dark" href="/#quiz">Обсудить мой проект <span aria-hidden="true">↗</span></Link></Reveal></section>
        <section className="benefits-section section-pad"><div className="shell benefits-layout"><Reveal><SectionHeading kicker="ПРИНЦИПЫ РАБОТЫ" title="Красиво.<br />Удобно.<br />По-вашему." text="Сначала слушаем, затем проектируем — с вниманием к пространству и деталям." /></Reveal><div className="benefit-list">{benefits.map((item) => <Reveal key={item.number}><article className="benefit-item"><span className="benefit-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="benefit-symbol" aria-hidden="true">↗</span></article></Reveal>)}</div></div></section>
        <section className="steps-section section-pad"><div className="shell steps-layout"><Reveal><SectionHeading kicker="ПОНЯТНЫЙ ПУТЬ" title="От идеи<br />к пространству" text="Этапы обсуждаются и уточняются под конкретную задачу." /></Reveal><div className="steps-list">{workSteps.map((item) => <Reveal key={item.number}><article className="step-item"><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><i aria-hidden="true" /></article></Reveal>)}</div></div></section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
