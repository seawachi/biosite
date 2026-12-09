import saved from "@/data/github-activity.json";

export type Activity = {
  total: number;
  days: { date: string; level: number }[];
};

// Reads the public contribution graph, the same one shown on the GitHub profile.
const load = async (): Promise<Activity> => {
  const response = await fetch(
    "https://github.com/users/seawachi/contributions",
    { signal: AbortSignal.timeout(10_000) },
  );
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const html = await response.text();

  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
  const days = [
    ...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g),
  ]
    .map((m) => ({ date: m[1]!, level: Number(m[2]) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!total || days.length < 300) throw new Error("GitHub page changed");

  return { total: Number(total.replaceAll(",", "")), days };
};

// Fetched once per build. If GitHub can't be read, the saved copy is used.
export const activity: Promise<Activity> = load().catch((error: unknown) => {
  console.warn("GitHub activity: using the saved copy.", error);
  return saved;
});
