import type { Metadata } from "next";
import Image from "next/image";
import { Footer, MobileContactBar } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { company } from "@/app/data/content";
import { LeadForm } from "@/app/components/lead-form";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Свяжитесь со студией MEBELIKA и расскажите о своей будущей кухне.",
};

export default function ContactsPage() {
  const hasContacts = Boolean(company.phone || company.email || company.city || company.address || company.hours || company.telegram || company.whatsapp);
  return (
    <>
      <Header />
      <main>
        <section className="page-intro shell"><div className="page-intro-copy"><span className="eyebrow">КОНТАКТЫ</span><h1>Давайте<br /><em>знакомиться.</em></h1><p>Расскажите о пространстве и своих идеях. Мы поможем найти направление и обсудить следующие шаги.</p></div><div className="page-intro-image"><Image src="/images/materials.jpg" alt="Фактуры и материалы для индивидуального проекта кухни" fill priority sizes="(max-width: 700px) 100vw, 48vw" /></div></section>
        <section className="shell contacts-page-grid">
          <div className="contacts-list">
            {company.phone && <div><span className="eyebrow">ТЕЛЕФОН</span><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a></div>}
            {company.email && <div><span className="eyebrow">EMAIL</span><a href={`mailto:${company.email}`}>{company.email}</a></div>}
            {company.city && <div><span className="eyebrow">ГОРОД</span><span>{company.city}</span></div>}
            {company.address && <div><span className="eyebrow">АДРЕС</span><span>{company.address}</span></div>}
            {company.hours && <div><span className="eyebrow">РЕЖИМ РАБОТЫ</span><span>{company.hours}</span></div>}
            {company.telegram && <div><span className="eyebrow">TELEGRAM</span><a href={company.telegram} target="_blank" rel="noreferrer">Написать в Telegram ↗</a></div>}
            {company.whatsapp && <div><span className="eyebrow">WHATSAPP</span><a href={company.whatsapp} target="_blank" rel="noreferrer">Написать в WhatsApp ↗</a></div>}
            {!hasContacts && <p className="missing-contact">Подтверждённые контакты студии будут добавлены владельцем сайта в настройки окружения.</p>}
          </div>
          <div className="contacts-form"><span className="eyebrow">ОСТАВИТЬ ЗАЯВКУ</span><h2>Расскажите<br />о вашей кухне</h2><LeadForm compact source="contacts-page" /></div>
        </section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
