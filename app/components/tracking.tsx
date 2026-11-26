"use client";

import { useEffect } from "react";
import { trackEvent } from "@/app/components/lead-form";

export function Tracking() {
  useEffect(() => {
    let quizStarted = false;
    function onDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!quizStarted && target.closest("#quiz") && !target.closest("a[href]")) {
        quizStarted = true;
        trackEvent("quiz_started");
      }
      const link = target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackEvent("phone_click", { source: "site-link" });
      if (/telegram\.me|t\.me|whatsapp|wa\.me/i.test(href)) trackEvent("messenger_click", { source: href.includes("telegram") || href.includes("t.me") ? "telegram" : "whatsapp" });
      if (href.includes("#quiz")) trackEvent("form_open", { source: "site-cta" });
      if (href.startsWith("/projects/")) trackEvent("project_open", { project: href.split("/").pop() || "" });
      if (href.startsWith("/catalog/")) trackEvent("kitchen_concept_open", { kitchen: href.split("/").pop() || "" });
    }
    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, []);

  return null;
}

export function TrackOnView({ event, value }: { event: string; value: string }) {
  useEffect(() => {
    trackEvent(event, { value });
  }, [event, value]);
  return null;
}
