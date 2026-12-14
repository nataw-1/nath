import { ContributionGraph, type ContributionData } from "@/components/smoothui/contribution-graph";

const PROFILE = "nataw-1";
const CONTRIBUTIONS_URL = `https://github.com/users/${PROFILE}/contributions`;

async function readContributions(): Promise<{ year: number; data: ContributionData[] }> {
  const year = new Date().getUTCFullYear();
  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      headers: { "user-agent": "NathanPortfolio/1.0" },
      cache: "force-cache",
    });
    if (!response.ok) return { year, data: [] };
    const html = await response.text();
    const data: ContributionData[] = [];
    const cells = html.matchAll(/<td\b([^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*)><\/td>\s*<tool-tip\b[^>]*>([\s\S]*?)<\/tool-tip>/g);
    for (const match of cells) {
      const [, attributes, date, tooltip] = match;
      if (!date.startsWith(String(year))) continue;
      const level = Number(attributes.match(/\bdata-level="([0-4])"/)?.[1] ?? 0);
      const text = tooltip.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&#39;/g, "'").replace(/&amp;/g, "&");
      const count = Number(text.match(/(\d+) contribution/)?.[1] ?? 0);
      data.push({ date, count, level });
    }
    return { year, data };
  } catch {
    return { year, data: [] };
  }
}

export async function GitHubContributionCalendar() {
  const { year, data } = await readContributions();
  if (data.length === 0) {
    return <div className="github-activity-unavailable"><p>GitHub’s live calendar could not be loaded right now.</p><a href="https://github.com/users/nataw-1/contributions" target="_blank" rel="noopener noreferrer">Open live contribution activity ↗</a></div>;
  }
  return <div className="github-calendar-card">
    <div className="github-calendar-heading"><span className="eyebrow">Contribution activity · {year}</span><span className="activity-status"><span aria-hidden="true" /> Live public data</span></div>
    <p className="github-calendar-hint">Daily activity from GitHub’s public contribution calendar. Hover or focus a square for its date and count.</p>
    <ContributionGraph data={data} year={year} dataLabel="Verified public GitHub activity" />
    <a className="text-link" href={CONTRIBUTIONS_URL} target="_blank" rel="noopener noreferrer">Open full GitHub activity <span aria-hidden="true">↗</span></a>
  </div>;
}
