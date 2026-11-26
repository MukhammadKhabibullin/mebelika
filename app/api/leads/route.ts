import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requests = new Map<string, { count: number; resetAt: number }>();

type LeadPayload = {
  name?: unknown;
  phone?: unknown;
  consent?: unknown;
  website?: unknown;
  [key: string]: unknown;
};

function text(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_000) return jsonError("Форма содержит слишком много данных.", 413);

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originUrl = new URL(origin);
      const loopbackHosts = new Set(["localhost", "127.0.0.1", "::1"]);
      const localAlias = process.env.NODE_ENV !== "production" && loopbackHosts.has(originUrl.hostname) && loopbackHosts.has(request.nextUrl.hostname);
      const expectedOrigin = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : request.nextUrl.origin;
      if (originUrl.origin !== expectedOrigin && !localAlias) return jsonError("Источник запроса не подтверждён.", 403);
    } catch {
      return jsonError("Некорректный источник запроса.", 403);
    }
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientKey = request.headers.get("x-real-ip") || forwardedFor || "unknown";
  const now = Date.now();
  for (const [key, value] of requests) if (value.resetAt <= now) requests.delete(key);
  const rate = requests.get(clientKey);
  if (rate && rate.resetAt > now && rate.count >= MAX_REQUESTS) return jsonError("Слишком много попыток. Пожалуйста, попробуйте позже.", 429);
  requests.set(clientKey, rate && rate.resetAt > now ? { count: rate.count + 1, resetAt: rate.resetAt } : { count: 1, resetAt: now + WINDOW_MS });

  let payload: LeadPayload;
  try {
    payload = await request.json() as LeadPayload;
  } catch {
    return jsonError("Не удалось прочитать данные формы.", 400);
  }

  const name = text(payload.name, 80);
  const phone = text(payload.phone, 24);
  if (name.length < 2 || !/^\+?[0-9\s().-]{10,24}$/.test(phone)) return jsonError("Проверьте имя и номер телефона.", 400);
  if (payload.consent !== true) return jsonError("Для отправки заявки необходимо согласие на обработку данных.", 400);
  if (text(payload.website, 200)) return jsonError("Не удалось принять заявку.", 400);

  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (!webhookUrl) return jsonError("Форма пока не подключена к приёму заявок. Настройте LEADS_WEBHOOK_URL на сервере.", 503);

  let endpoint: URL;
  try {
    endpoint = new URL(webhookUrl);
    const isLocalDev = process.env.NODE_ENV !== "production" && ["localhost", "127.0.0.1"].includes(endpoint.hostname);
    if (endpoint.protocol !== "https:" && !isLocalDev) return jsonError("Серверная интеграция настроена некорректно.", 503);
  } catch {
    return jsonError("Серверная интеграция настроена некорректно.", 503);
  }

  const lead = {
    name,
    phone,
    consent: true,
    source: text(payload.source, 60) || "website",
    interest: text(payload.interest, 200),
    comment: text(payload.comment, 1200),
    layout: text(payload.layout, 80),
    style: text(payload.style, 80),
    dimensions: text(payload.dimensions, 80),
    dimensionsUnknown: payload.dimensionsUnknown === true,
    budget: text(payload.budget, 100),
    budgetConsultation: payload.budgetConsultation === true,
    contactMethod: text(payload.contactMethod, 60),
    submittedAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEADS_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.LEADS_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!response.ok) return jsonError("Сервис приёма заявок временно недоступен. Попробуйте позже или свяжитесь с нами напрямую.", 502);
    return NextResponse.json({ ok: true, message: "Заявка передана." });
  } catch {
    return jsonError("Не удалось связаться с сервисом приёма заявок. Попробуйте позже.", 502);
  }
}
