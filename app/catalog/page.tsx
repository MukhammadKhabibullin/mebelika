import type { Metadata } from "next";
import { Footer, PageIntro, MobileContactBar } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { CatalogFilter } from "@/app/components/catalog-filter";

export const metadata: Metadata = {
  title: "Каталог кухонь",
  description: "Дизайн-концепции кухонь MEBELIKA: современный стиль, минимализм, Japandi и природные оттенки.",
};

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main>
        <PageIntro kicker="КОЛЛЕКЦИЯ MEBELIKA" title="Найдите кухню<br />в своём стиле" description="Исследуйте направления и сочетания материалов. Каждая концепция может быть адаптирована под планировку и ваш образ жизни." image={{ src: "/images/kitchen-japandi.jpg", alt: "Светлая кухня Japandi из натурального дерева и камня" }} />
        <section className="shell inner-page-section"><CatalogFilter /><p className="concept-notice"><span aria-hidden="true">✳</span> Все изображения каталога — дизайн-концепции для примера стиля. Стоимость рассчитывается индивидуально.</p></section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
