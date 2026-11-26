import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { kitchens } from "@/app/data/content";
import { Footer, MobileContactBar, ConceptNotice } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { Gallery } from "@/app/components/gallery";
import { RequestDialog } from "@/app/components/request-dialog";
import { TrackOnView } from "@/app/components/tracking";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return kitchens.map((kitchen) => ({ slug: kitchen.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kitchen = kitchens.find((item) => item.slug === slug);
  if (!kitchen) return { title: "Концепция не найдена" };
  return { title: kitchen.title, description: kitchen.shortDescription };
}

export default async function KitchenDetailPage({ params }: Props) {
  const { slug } = await params;
  const kitchen = kitchens.find((item) => item.slug === slug);
  if (!kitchen) notFound();

  const galleryImages = [
    { src: kitchen.image, alt: kitchen.imageAlt },
    { src: "/images/kitchen-japandi.jpg", alt: "Пример фактуры натурального дерева в интерьере кухни" },
    { src: "/images/kitchen-sage.jpg", alt: "Пример сочетания спокойного цвета и каменной поверхности" },
  ];

  return (
    <>
      <Header />
      <main className="shell detail-hero">
        <TrackOnView event="kitchen_concept_view" value={kitchen.slug} />
        <div className="breadcrumbs"><Link href="/">Главная</Link> / <Link href="/catalog">Кухни</Link> / {kitchen.title}</div>
        <div className="detail-heading"><div><span className="eyebrow">ДИЗАЙН-КОНЦЕПЦИЯ · {kitchen.style.toUpperCase()}</span><h1>{kitchen.title}</h1></div><p>{kitchen.description}</p></div>
        <Gallery images={galleryImages} title={kitchen.title} />
        <ConceptNotice />
        <section className="detail-content">
          <div><h2>Идея и особенности</h2><p>{kitchen.description}</p><ul>{kitchen.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="detail-attributes"><div><span className="eyebrow">СТИЛЬ</span><span>{kitchen.style}</span></div><div><span className="eyebrow">ОТТЕНОК</span><span>{kitchen.color}</span></div></div></div>
          <div><h2>Материалы в концепции</h2><p>Состав и доступность материалов подтверждаются при обсуждении конкретного проекта.</p><ul>{kitchen.materials.map((material) => <li key={material}>{material}</li>)}</ul><div className="detail-attributes"><div><span className="eyebrow">ВОЗМОЖНЫЕ ПЛАНИРОВКИ</span><span>{kitchen.layout.join(" · ")}</span></div><div><span className="eyebrow">СТОИМОСТЬ</span><span>Рассчитывается индивидуально</span></div></div></div>
        </section>
        <section className="detail-cta"><h2>Хотите адаптировать эту идею<br /><em>под ваш дом?</em></h2><RequestDialog interest={kitchen.title} buttonText="Рассчитать кухню" source="kitchen-detail" /></section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
