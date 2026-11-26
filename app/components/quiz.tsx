"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/app/components/lead-form";

type QuizAnswers = {
  layout: string;
  style: string;
  dimensions: string;
  dimensionsUnknown: boolean;
  budget: string;
  budgetConsultation: boolean;
  name: string;
  phone: string;
  contactMethod: string;
  comment: string;
  consent: boolean;
};

const initialAnswers: QuizAnswers = {
  layout: "", style: "", dimensions: "", dimensionsUnknown: false, budget: "", budgetConsultation: false,
  name: "", phone: "", contactMethod: "Телефон", comment: "", consent: false,
};

const options = {
  layout: ["Прямая", "Угловая", "П-образная", "С островом", "Пока не определился"],
  style: ["Современный", "Минимализм", "Japandi", "Неоклассика", "Нужна помощь с выбором"],
};

export function Quiz() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>(initialAnswers);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("mebelika-quiz");
      if (saved) setAnswers({ ...initialAnswers, ...JSON.parse(saved) });
      const params = new URLSearchParams(window.location.search);
      const interest = params.get("interest") || params.get("project");
      if (interest) setAnswers((current) => ({ ...current, comment: `Интересует похожий проект: ${interest}` }));
    } catch {
      try { sessionStorage.removeItem("mebelika-quiz"); } catch { /* Storage may be unavailable in private browsing. */ }
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("mebelika-quiz", JSON.stringify(answers));
  }, [answers]);

  function update<K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function choose(key: "layout" | "style", value: string) {
    update(key, value);
    setStep((current) => Math.min(5, current + 1));
  }

  function nextStep() {
    if (step === 1 && !answers.layout) return;
    if (step === 2 && !answers.style) return;
    if (step === 3 && !answers.dimensions && !answers.dimensionsUnknown) return;
    if (step === 4 && !answers.budget && !answers.budgetConsultation) return;
    setStep((current) => Math.min(5, current + 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    trackEvent("quiz_completed");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, source: "project-quiz", website: "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Не удалось отправить ответы.");
      setStatus("success");
      setMessage("Спасибо. Специалист подготовит индивидуальный расчёт и свяжется с вами.");
      sessionStorage.removeItem("mebelika-quiz");
      trackEvent("quiz_success");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Не удалось отправить ответы. Попробуйте ещё раз.");
    }
  }

  function onDimensionsChange(event: ChangeEvent<HTMLInputElement>) {
    update("dimensions", event.target.value);
    if (event.target.value) update("dimensionsUnknown", false);
  }

  const stepTitles = ["Планировка", "Стиль", "Размеры", "Бюджет", "Контакты"];
  const canContinue = step === 1 ? Boolean(answers.layout)
    : step === 2 ? Boolean(answers.style)
      : step === 3 ? Boolean(answers.dimensions || answers.dimensionsUnknown)
        : step === 4 ? Boolean(answers.budget || answers.budgetConsultation)
          : true;

  return (
    <div className="quiz-shell">
      <div className="quiz-topline"><span>ИНДИВИДУАЛЬНЫЙ РАСЧЁТ</span><span>0{step} / 05</span></div>
      <div className="quiz-progress" aria-label={`Шаг ${step} из 5`}><span style={{ width: `${step * 20}%` }} /></div>
      <div className="quiz-step-label">Шаг {step} · {stepTitles[step - 1]}</div>
      {status === "success" ? (
        <div className="quiz-success"><span className="success-mark">✓</span><h3>Спасибо за доверие</h3><p>{message}</p><button className="text-link" type="button" onClick={() => { setStatus("idle"); setStep(1); setAnswers(initialAnswers); }}>Заполнить ещё раз ↗</button></div>
      ) : (
        <form onSubmit={handleSubmit}>
          {step === 1 && <div className="quiz-step"><h3>Какая планировка вам ближе?</h3><p>Если пока не уверены, выберите последний вариант.</p><div className="choice-grid">{options.layout.map((item, index) => <button className={`choice-card${answers.layout === item ? " is-selected" : ""}`} type="button" key={item} onClick={() => choose("layout", item)}><span className={`layout-sketch layout-sketch-${index}`} aria-hidden="true"><i /><i /></span><span>{item}</span></button>)}</div></div>}
          {step === 2 && <div className="quiz-step"><h3>Какой стиль вам нравится?</h3><p>Это ориентир — вместе мы сможем уточнить детали.</p><div className="choice-grid choice-grid-compact">{options.style.map((item) => <button className={`choice-pill${answers.style === item ? " is-selected" : ""}`} type="button" key={item} onClick={() => choose("style", item)}>{item}<span aria-hidden="true">↗</span></button>)}</div></div>}
          {step === 3 && <div className="quiz-step"><h3>Известны размеры кухни?</h3><p>Можно указать приблизительные размеры помещения.</p><label className="field-label quiz-input-label">Длина × ширина<input value={answers.dimensions} onChange={onDimensionsChange} placeholder="Например, 3,2 × 2,8 м" /></label><label className="inline-check"><input type="checkbox" checked={answers.dimensionsUnknown} onChange={(event) => { update("dimensionsUnknown", event.target.checked); if (event.target.checked) update("dimensions", ""); }} /><span>Пока не знаю</span></label></div>}
          {step === 4 && <div className="quiz-step"><h3>Какой бюджет вы планируете?</h3><p>Это поможет подобрать направление проекта.</p><label className="field-label quiz-input-label">Предполагаемый бюджет<input inputMode="numeric" value={answers.budget} onChange={(event) => { update("budget", event.target.value); if (event.target.value) update("budgetConsultation", false); }} placeholder="Например, от 500 000 ₽" /></label><label className="inline-check"><input type="checkbox" checked={answers.budgetConsultation} onChange={(event) => { update("budgetConsultation", event.target.checked); if (event.target.checked) update("budget", ""); }} /><span>Нужна консультация</span></label></div>}
          {step === 5 && <div className="quiz-step"><h3>Куда отправить расчёт?</h3><p>Стоимость кухни рассчитывается индивидуально. Специалист уточнит детали проекта.</p><div className="quiz-contact-fields"><label className="field-label">Ваше имя<input value={answers.name} onChange={(event) => update("name", event.target.value)} autoComplete="name" required minLength={2} maxLength={80} placeholder="Как к вам обращаться" /></label><label className="field-label">Номер телефона<input value={answers.phone} onChange={(event) => update("phone", event.target.value)} type="tel" autoComplete="tel" required minLength={10} maxLength={24} placeholder="+7 (___) ___-__-__" /></label><label className="field-label">Предпочтительный способ связи<select value={answers.contactMethod} onChange={(event) => update("contactMethod", event.target.value)}><option>Телефон</option><option>WhatsApp</option><option>Telegram</option></select></label><label className="field-label">Комментарий <span>необязательно</span><textarea value={answers.comment} onChange={(event) => update("comment", event.target.value)} rows={2} maxLength={1200} placeholder="Что ещё важно учесть?" /></label><label className="honeypot" aria-hidden="true">Оставьте это поле пустым<input tabIndex={-1} autoComplete="off" name="website" /></label><label className="consent-check"><input type="checkbox" checked={answers.consent} onChange={(event) => update("consent", event.target.checked)} required /><span>Согласен(на) на обработку персональных данных и принимаю <Link href="/privacy">политику конфиденциальности</Link>.</span></label></div></div>}
          {status === "error" && <p className="form-feedback form-feedback-error" role="alert">{message}</p>}
          <div className="quiz-controls">
            <button className="quiz-back" type="button" onClick={() => setStep((current) => Math.max(1, current - 1))} disabled={step === 1}>← Назад</button>
            {step < 5 ? <button className="button button-dark" type="button" onClick={nextStep} disabled={!canContinue}>Продолжить <span aria-hidden="true">→</span></button> : <button className="button button-dark" type="submit" disabled={status === "sending" || !answers.consent}>{status === "sending" ? "Отправляем…" : "Получить расчёт"}<span aria-hidden="true">↗</span></button>}
          </div>
        </form>
      )}
    </div>
  );
}
