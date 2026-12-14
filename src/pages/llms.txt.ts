import type { APIRoute } from "astro";
import { contact, translations } from "@/i18n/translations";

// Plain-text summary for AI assistants (https://llmstxt.org), built from the
// same content as the English page so the two never drift apart.
export const GET: APIRoute = ({ site }) => {
  const t = translations.en;
  const url = (path: string) => new URL(path, site).href;
  const email = contact.email.replace(/^mailto:/, "");

  const work = t.projects.map((p) => {
    const lines = [`### ${p.title} (${p.period})`, `Role: ${p.role}`];
    if (p.summary) lines.push(p.summary);
    if (p.note) lines.push(`Note: ${p.note}`);
    if (p.features)
      lines.push(...p.features.map((f) => `- ${f.name}: ${f.text}`));
    lines.push(...p.bullets.map((b) => `- ${b}`));
    if (p.tech) lines.push(`Tech: ${p.tech}`);
    if (p.links) lines.push(...p.links.map((l) => `- [${l.label}](${l.href})`));
    return lines.join("\n");
  });

  const side = t.sideProjects.map(
    (p) =>
      `- [${p.title}](${p.links[0]?.href ?? url("/")}) (${p.period}): ${p.summary} Tech: ${p.tech}.`,
  );

  const body = `# ${t.name} (Sea)

> ${t.description}

${t.about}

${t.seekingLead} ${t.seekingRoles}.

Location: Bangkok, Thailand. Thai name: ${translations.th.name}.

## Links

- [Portfolio (English)](${url("/")}): full profile with projects, media and skills
- [Portfolio (Thai)](${url("/th/")}): the same profile in Thai
- [Resume (PDF)](${url(contact.resume)}): one-page internship resume
- [GitHub](${contact.github}): code and contribution history
- [Email](mailto:${email}): ${email}

## Education

${t.education
  .map(
    (e) =>
      `- ${e.school}, ${e.detail} (${e.period}). Coursework: ${e.coursework}`,
  )
  .join("\n")}

## Work and projects

${work.join("\n\n")}

## Side projects

${side.join("\n")}

## Honors

${t.honors.map((h) => `- ${h.period}: ${h.award}, ${h.event}`).join("\n")}

## Skills

${t.skills.map((s) => `- ${s.label}: ${s.value}`).join("\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
