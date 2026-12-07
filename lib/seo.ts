import type { SiteSettings } from "@/lib/settings";
import { SOCIAL_PROFILES } from "@/lib/contact";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://menshealthindelhi.co.in"
).replace(/\/+$/, "");

export const CLINIC_NAME = "Dr. Vinod Raina Clinic";
export const DOCTOR_NAME = "Dr. Vinod Raina";

export function absoluteUrl(path = ""): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildClinicJsonLd(settings: SiteSettings, pageUrl = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#clinic`,
    name: settings.clinicName || CLINIC_NAME,
    url: pageUrl,
    telephone: settings.phone,
    email: settings.email,
    image: absoluteUrl("/og-image.jpg"),
    logo: absoluteUrl("/logo-512.png"),
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Dr. Vinod Raina Clinic, E-34 Ekta Apartment, Saket, New Delhi 110017"),
    isAcceptingNewPatients: true,
    sameAs: SOCIAL_PROFILES,
    knowsLanguage: ["en", "hi"],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        settings.address ||
        "E-34, EKTA APARTMENT, Saket, Near Opposite, Malviya Nagar Metro Station",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110017",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "Place", name: "Saket" },
      { "@type": "Place", name: "Malviya Nagar" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Noida" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "12:00",
        closes: "15:00",
      },
    ],
    medicalSpecialty: [
      "InfectiousDisease",
      "Urologic",
      "PrimaryCare",
    ],
    availableService: [
      { "@type": "MedicalTherapy", name: "HIV Treatment & ART Care" },
      { "@type": "MedicalTherapy", name: "PEP (Post-Exposure Prophylaxis) within 72 hours" },
      { "@type": "MedicalTherapy", name: "PrEP (Pre-Exposure Prophylaxis)" },
      { "@type": "MedicalTest", name: "Confidential STI / STD Testing & Treatment" },
      { "@type": "MedicalTherapy", name: "Erectile Dysfunction (ED) Treatment" },
      { "@type": "MedicalTherapy", name: "Premature Ejaculation (PE) Treatment" },
      { "@type": "MedicalTherapy", name: "Low Libido & Performance Anxiety Care" },
    ],
    founder: {
      "@type": "Physician",
      "@id": `${SITE_URL}/#doctor`,
      name: DOCTOR_NAME,
      image: absoluteUrl("/images/doctor-illustration.svg"),
      url: absoluteUrl("/about"),
      telephone: settings.phone,
      medicalSpecialty: ["InfectiousDisease", "Urologic"],
      award: [
        "Dr. B.R. Ambedkar Seva Ratna Award (2012) - Best Sexologist Doctor in Delhi",
        "Best Sexologist in Delhi (2012) - Prime Time Research Media",
      ],
      sameAs: [
        ...SOCIAL_PROFILES,
        SITE_URL,
        absoluteUrl("/about"),
        absoluteUrl("/doctors"),
      ],
      worksFor: { "@id": `${SITE_URL}/#clinic` },
    },
  };
}

export function buildFaqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: { href?: string; label: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "Article"],
    headline: params.title,
    description: params.description,
    url: params.url,
    mainEntityOfPage: params.url,
    ...(params.image ? { image: absoluteUrl(params.image) } : {}),
    datePublished: params.datePublished || new Date().toISOString(),
    dateModified: params.dateModified || params.datePublished || new Date().toISOString(),
    author: {
      "@type": "Physician",
      name: DOCTOR_NAME,
      url: absoluteUrl("/doctors"),
    },
    reviewedBy: {
      "@type": "Physician",
      name: DOCTOR_NAME,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "MedicalClinic",
      name: CLINIC_NAME,
      url: SITE_URL,
    },
    ...(params.tags?.length ? { keywords: params.tags.join(", ") } : {}),
    inLanguage: "en-IN",
  };
}

export type IndexNowResult = {
  ok: boolean;
  status?: number;
  count: number;
  message: string;
};

/**
 * Notify IndexNow-compatible search engines (Bing, Yandex, ChatGPT Search)
 * and return detailed status for the admin SEO dashboard.
 */
/**
 * IndexNow key. Not a secret — it is published at /<key>.txt so search engines can verify ownership.
 * INDEXNOW_KEY in Vercel overrides it (then also add public/<key>.txt for that key).
 */
export const INDEXNOW_KEY = process.env.INDEXNOW_KEY?.trim() || "a403ac076c7962fbbd31198a09dbc223";

export async function pingIndexNowDetailed(paths: string[]): Promise<IndexNowResult> {
  const key = INDEXNOW_KEY;
  const uniquePaths = Array.from(new Set(paths)).filter(Boolean);

  if (!key) {
    return {
      ok: false,
      count: 0,
      message: "INDEXNOW_KEY env variable is not set. Add INDEXNOW_KEY in Vercel / .env and place <key>.txt in public/.",
    };
  }

  if (!uniquePaths.length) {
    return { ok: false, count: 0, message: "No URLs provided to submit." };
  }

  try {
    const host = new URL(SITE_URL).host;
    const urlList = uniquePaths.map((p) => absoluteUrl(p));
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: absoluteUrl(`/${key}.txt`),
        urlList,
      }),
    });

    if (res.ok) {
      return {
        ok: true,
        status: res.status,
        count: urlList.length,
        message: `Submitted ${urlList.length} URL(s) to IndexNow (HTTP ${res.status}).`,
      };
    }

    return {
      ok: false,
      status: res.status,
      count: urlList.length,
      message: `IndexNow returned HTTP ${res.status}. Verify /${key}.txt is accessible at ${SITE_URL}/${key}.txt.`,
    };
  } catch (err) {
    return {
      ok: false,
      count: 0,
      message: err instanceof Error ? err.message : "IndexNow request failed.",
    };
  }
}

/**
 * Non-blocking helper for blog create/update/import actions.
 */
export async function pingIndexNow(paths: string[]): Promise<void> {
  try {
    await pingIndexNowDetailed(paths);
  } catch (err) {
    console.warn("IndexNow ping skipped:", err);
  }
}
