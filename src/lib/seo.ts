import { contact, translations, type Translation } from "@/i18n/translations";

/** Paths of each language version, used for canonical and hreflang links. */
export const localePaths = { en: "/", th: "/th/" } as const;

export const ogImage = { path: "/photo.jpg", width: 342, height: 400 };

const email = contact.email.replace(/^mailto:/, "");

/** Split "A · B · C" tech strings and comma lists into single keywords. */
const splitList = (value: string) =>
  value
    .split(/[·,]/)
    .map((s) => s.trim())
    .filter(Boolean);

/**
 * JSON-LD for search and answer engines: a ProfilePage about one Person,
 * with school, awards, skills, and the work listed on the page.
 */
export function buildJsonLd(t: Translation, site: URL) {
  const en = translations.en;
  const th = translations.th;
  const pageUrl = new URL(localePaths[t.locale], site).href;
  const homeUrl = new URL("/", site).href;
  const personId = `${homeUrl}#person`;

  const knowsAbout = [
    ...new Set([
      "DevOps",
      "Backend development",
      "Full-stack web development",
      "Machine learning",
      "Computer vision",
      ...en.skills.slice(0, 4).flatMap((s) => splitList(s.value)),
    ]),
  ];

  const person = {
    "@type": "Person",
    "@id": personId,
    name: en.name,
    alternateName: ["Sea", th.name, "ซี"],
    givenName: "Wachirawich",
    familyName: "Boonsin",
    url: homeUrl,
    image: new URL(ogImage.path, site).href,
    email,
    description: t.description,
    jobTitle: "Computer Engineering student",
    seeks: {
      "@type": "Demand",
      description: `Internship in ${en.seekingRoles}`,
    },
    affiliation: { "@id": `${homeUrl}#chula` },
    alumniOf: [
      { "@id": `${homeUrl}#chula` },
      {
        "@type": "EducationalOrganization",
        name: en.education[1]?.school,
        address: { "@type": "PostalAddress", addressCountry: "TH" },
      },
    ],
    homeLocation: {
      "@type": "Place",
      name: "Bangkok, Thailand",
    },
    nationality: { "@type": "Country", name: "Thailand" },
    knowsLanguage: ["th", "en"],
    knowsAbout,
    award: en.honors.map((h) => `${h.award}, ${h.event} (${h.period})`),
    sameAs: [contact.github],
  };

  const chula = {
    "@type": "CollegeOrUniversity",
    "@id": `${homeUrl}#chula`,
    name: "Chulalongkorn University",
    alternateName: "จุฬาลงกรณ์มหาวิทยาลัย",
    url: "https://www.chula.ac.th",
  };

  const openraan = {
    "@type": "Organization",
    name: "Openraan",
    url: "https://openraan.com",
    founder: { "@id": personId },
  };

  const work = [...t.projects, ...t.sideProjects].map((p) => {
    const link = p.links?.[0]?.href;
    return {
      "@type": "CreativeWork",
      name: p.title,
      ...("role" in p && p.role ? { abstract: p.role } : {}),
      ...(p.summary ? { description: p.summary } : {}),
      ...(p.tech ? { keywords: splitList(p.tech).join(", ") } : {}),
      ...(link ? { url: link } : {}),
      creator: { "@id": personId },
      inLanguage: t.lang,
    };
  });

  const page = {
    "@type": "ProfilePage",
    "@id": `${pageUrl}#page`,
    url: pageUrl,
    name: t.title,
    description: t.description,
    inLanguage: t.lang,
    dateModified: new Date().toISOString().slice(0, 10),
    mainEntity: { "@id": personId },
    hasPart: work,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [page, person, chula, openraan],
  };
}
