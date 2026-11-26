"use client";

import { MouseEvent, useRef } from "react";
import { LeadForm, trackEvent } from "@/app/components/lead-form";

export function RequestDialog({ interest, buttonText = "Обсудить проект", source = "concept-detail" }: { interest: string; buttonText?: string; source?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openDialog() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    trackEvent("form_open", { source });
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  }

  return (
    <>
      <button className="button button-dark" type="button" onClick={openDialog}>{buttonText}<span aria-hidden="true">↗</span></button>
      <dialog className="request-dialog" ref={dialogRef} aria-labelledby="request-dialog-title" onClick={closeOnBackdrop}>
        <div className="request-dialog-top"><span className="eyebrow">ИНДИВИДУАЛЬНЫЙ ПРОЕКТ</span><button type="button" className="dialog-close" aria-label="Закрыть форму" onClick={() => dialogRef.current?.close()}>×</button></div>
        <h2 id="request-dialog-title">Обсудим идею<br /><em>«{interest}»</em></h2>
        <p className="request-dialog-note">Мы добавим выбранную концепцию к вашей заявке.</p>
        <LeadForm interest={interest} source={source} compact />
      </dialog>
    </>
  );
}
