"use client";

import Image from "next/image";
import { KeyboardEvent, useEffect, useState } from "react";

export function Gallery({ images, title }: { images: { src: string; alt: string }[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => current === null ? null : (current + 1) % images.length);
      if (event.key === "ArrowLeft") setActive((current) => current === null ? null : (current + images.length - 1) % images.length);
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.classList.remove("modal-open"); };
  }, [active, images.length]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "Enter" || event.key === " ") setActive(index);
  }

  return (
    <>
      <div className="detail-gallery">
        {images.map((item, index) => <button className={`gallery-thumb gallery-thumb-${index % 3}`} type="button" key={`${item.src}-${index}`} aria-label={`Открыть изображение ${index + 1}: ${title}`} onClick={() => setActive(index)} onKeyDown={(event) => handleKey(event, index)}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 90vw, 60vw" /></button>)}
      </div>
      {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Галерея проекта ${title}`} onClick={() => setActive(null)}><button className="lightbox-close" type="button" aria-label="Закрыть галерею" onClick={() => setActive(null)}>×</button><button className="lightbox-arrow lightbox-prev" type="button" aria-label="Предыдущее фото" onClick={(event) => { event.stopPropagation(); setActive((active + images.length - 1) % images.length); }}>←</button><figure onClick={(event) => event.stopPropagation()}><Image src={images[active].src} alt={images[active].alt} fill sizes="92vw" priority /><figcaption>{title} · {active + 1} / {images.length}</figcaption></figure><button className="lightbox-arrow lightbox-next" type="button" aria-label="Следующее фото" onClick={(event) => { event.stopPropagation(); setActive((active + 1) % images.length); }}>→</button></div>}
    </>
  );
}
