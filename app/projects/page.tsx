import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/data/content";
import { Footer, PageIntro, MobileContactBar, ConceptNotice } from "@/app/components/site";
import { Header } from "@/app/components/header";

export const metadata: Metadata = {
  title: "Проекты и дизайн-концепции",
  description: "Вдохновение для вашей кухни: интерьерные концепции MEBELIKA с продуманной планировкой, материалами и деталями.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main>
        <PageIntro kicker="ИДЕИ И ОБРАЗЫ" title="Пространства,<br />в которых живут" description="Подборка интерьерных дизайн-концепций — для вдохновения и поиска своего направления. Это визуализации, а не реализованные проекты компании." image={{ src: "/images/kitchen-sage.jpg", alt: "Дизайн-концепция современной кухни в шалфейном оттенке" }} />
        <section className="shell inner-page-section">
          <div className="project-mosaic">{projects.map((project, index) => <article className={`project-tile project-tile-${index}`} key={project.slug}><Link href={`/projects/${project.slug}`} className="project-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 94vw, (max-width: 1100px) 48vw, 58vw" /><span className="project-tag">ДИЗАЙН-КОНЦЕПЦИЯ</span><span className="project-open" aria-hidden="true">↗</span></Link><div className="project-meta"><div><h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2><span>{project.style} · {project.layout}</span></div><span className="project-number">0{index + 1}</span></div></article>)}</div>
          <ConceptNotice />
        </section>
      </main>
      <Footer />
      <MobileContactBar />
    </>
  );
}
