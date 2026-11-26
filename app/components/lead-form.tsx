"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type LeadFormProps = { interest?: string; compact?: boolean; source?: string };

export function trackEvent(name: string, detail: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("mebelika:conversion", { detail: { event: name, ...detail } }));
  const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, string>> };
  analyticsWindow.dataLayer?.push({ event: name, ...detail });
}

export function LeadForm({ interest, compact = false, source = "contact-form" }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setMessage("");
    trackEvent("lead_form_submit", { source });
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          comment: formData.get("comment"),
          interest: interest || "",
          source,
          consent: formData.get("consent") === "on",
          website: formData.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Не удалось отправить заявку.");
      setStatus("success");
      setMessage("Спасибо. Ваша заявка передана специалисту.");
      trackEvent("lead_form_success", { source });
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Не удалось отправить заявку. Попробуйте ещё раз.");
    }
  }

  return (
    <form className={`lead-form${compact ? " lead-form-compact" : ""}`} onSubmit={handleSubmit}>
      <label className="field-label">Ваше имя<input name="name" autoComplete="name" placeholder="Как к вам обращаться" required minLength={2} maxLength={80} /></label>
      <label className="field-label">Номер телефона<input name="phone" type="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" required minLength={10} maxLength={24} /></label>
      <label className="field-label field-comment">Комментарий <span>необязательно</span><textarea name="comment" rows={compact ? 2 : 3} maxLength={1200} placeholder="Что важно учесть в проекте?" /></label>
      <label className="honeypot" aria-hidden="true">Оставьте это поле пустым<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent-check"><input name="consent" type="checkbox" required /><span>Согласен(на) на обработку персональных данных и принимаю <Link href="/privacy">политику конфиденциальности</Link>.</span></label>
      <button className="button button-dark form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Отправляем…" : "Обсудить проект"}<span aria-hidden="true">↗</span></button>
      <p className={`form-feedback form-feedback-${status}`} aria-live="polite">{message || (status === "idle" ? "Нажимая кнопку, вы передаёте нам свои контактные данные." : "")}</p>
    </form>
  );
}
