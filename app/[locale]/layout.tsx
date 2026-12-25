import type { Metadata } from "next";
import { Anton, Geist, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "../../i18n/routing";
import { Nav } from "../component/nav";
import { Footer } from "../component/footer";
import { IntroLoader } from "../component/intro-loader";
import { SmoothScroll } from "../component/smooth-scroll";
import { Cursor } from "../component/cursor";
import "../globals.css";         

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = IBM_Plex_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });
// Display face: Anton, tall condensed poster type (see .font-serif in globals.css)
const instrument = Anton({ variable: "--font-instrument", subsets: ["latin"], weight: "400" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: { languages: { en: "/en", fr: "/fr" } },
    openGraph: { title: t("title"), description: t("description"), images: ["/image.jpg"] },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body className="min-h-screen font-sans text-paper">
        <NextIntlClientProvider>
          <IntroLoader />
          <SmoothScroll />
          <Cursor />
          <div className="grain" aria-hidden />
          <div className="film-vignette" aria-hidden />
          <div className="scanlines" aria-hidden />
          <Nav />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
