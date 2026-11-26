import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/content";
import { Footer, MobileContactBar, ConceptNotice } from "@/app/components/site";
import { Header } from "@/app/components/header";
import { Gallery } from "@/app/components/gallery";
import { RequestDialog } from "@/app/components/request-dialog";
import { TrackOnView } from "@/app/components/tracking";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.description } : { title: "Концепция не найдена" };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const images = [
    { src: project.image, alt: project.imageAlt },
    { src: "/images/kitchen-japandi.jpg", alt: "Детали натуральной отделки кухни" },
    { src: "/images/kitchen-sage.jpg", alt: "Пример цветового решения для кухни" },
  ];

  return (
    <>
      <Header />
      <main className="shell detail-hero">
        <TrackOnView event="project_view" value={project.slug} />
        <div className="breadcrumbs"><Link href="/">Главная</Link> / <Link href="/projects">Проекты</Link> / {project.title}</div>
        <div className="detail-heading"><div><span className="eyebrow">ДИЗАЙН-КОНЦЕПЦИЯ · {project.style.toUpperCase()}</span><h1>{project.title}</h1></div><p>{project.description}</p></div>
        <div className="project-detail-layout"><div className="project-detail-copy"><ConceptNotice /><p>Планировка: {project.layout.toLowerCase()}.</p><p>Материалы в образе: {project.materials}.</p><p>Этот визуальный пример помогает обсудить настроение, детали и направление будущего индивидуального проекта. Решение адаптируется после замера и уточнения задачи.</p><RequestDialog interest={project.title} buttonText="Хочу похожую кухню" source="project-detail" /></div><Gallery images={images} title={project.title} /></div>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
