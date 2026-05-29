import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { isLocale, Locale, locales, rtlLocales } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = getMessages(locale);

  return (
    <div lang={locale} dir={rtlLocales.includes(locale) ? "rtl" : "ltr"}>
      <Header locale={locale} messages={t} />
      {children}
      <Footer locale={locale} messages={t} />
      <WhatsAppFloat />
    </div>
  );
}
