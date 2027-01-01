import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LabAudience } from "@/components/sections/lab/LabAudience";
import { LabFaq } from "@/components/sections/lab/LabFaq";
import { LabForm } from "@/components/sections/lab/LabForm";
import { LabHero } from "@/components/sections/lab/LabHero";
import { LabNotebook } from "@/components/sections/lab/LabNotebook";
import { LabPillars } from "@/components/sections/lab/LabPillars";
import { LabProcess } from "@/components/sections/lab/LabProcess";
import { HREFLANG, isLocale, LAB_PATHS, PRIVACY_PATHS, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.labTitle,
    description: dict.meta.labDescription,
    alternates: {
      canonical: LAB_PATHS[locale],
      languages: { [HREFLANG.fr]: LAB_PATHS.fr, [HREFLANG.en]: LAB_PATHS.en, "x-default": LAB_PATHS.fr },
    },
    openGraph: {
      title: dict.meta.labTitle,
      description: dict.meta.labDescription,
      url: `${siteConfig.siteUrl}${LAB_PATHS[locale]}`,
      locale: HREFLANG[locale].replace("-", "_"),
      type: "website",
      siteName: "CyberSentinelPro",
    },
    robots: { index: true, follow: true },
  };
}

/** Service schema for the lab. No credential fields, by policy. */
function LabJsonLd({ locale, copy, description }: { locale: Locale; copy: Dictionary["lab"]; description: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.name,
    description,
    provider: { "@type": "ProfessionalService", name: "CyberSentinelPro", url: `${siteConfig.siteUrl}/${locale}` },
    areaServed: { "@type": "AdministrativeArea", name: "Québec" },
    url: `${siteConfig.siteUrl}${LAB_PATHS[locale]}`,
    inLanguage: HREFLANG[locale],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Served at /fr/laboratoire (rewrite) and /en/lab. The form needs migration 002 on Supabase. */
export default async function LabPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { lab } = dict;
  return (
    <main id="main" className="relative z-10">
      <LabJsonLd locale={locale} copy={lab} description={dict.meta.labDescription} />
      <LabHero copy={lab} />
      <LabPillars copy={lab.pillars} />
      <LabProcess copy={lab.process} />
      <LabNotebook copy={lab.notebook} />
      <LabAudience copy={lab.audience} />
      <LabFaq copy={lab.faq} />
      <LabForm locale={locale} copy={lab.form} forms={dict.forms} privacyHref={PRIVACY_PATHS[locale]} />
    </main>
  );
}
