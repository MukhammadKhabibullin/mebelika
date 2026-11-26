import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Tracking } from "@/app/components/tracking";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const openGraphImage = siteUrl ? `${siteUrl.replace(/\/$/, "")}/images/kitchen-hero.jpg` : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "MEBELIKA — кухни, созданные для вашей жизни",
    template: "%s | MEBELIKA",
  },
  description: "Индивидуальное проектирование кухонь MEBELIKA. Эстетика, функциональность и внимание к деталям — от первой идеи до установки.",
  applicationName: "MEBELIKA",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "MEBELIKA",
    title: "MEBELIKA — кухни, созданные для вашей жизни",
    description: "Индивидуальные кухни и интерьерные решения.",
    ...(openGraphImage ? { images: [{ url: openGraphImage, width: 1536, height: 1024, alt: "Светлая кухня MEBELIKA с деревянным островом" }] } : {}),
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f7f3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}<Tracking /></body></html>;
}
