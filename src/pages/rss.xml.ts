import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { isPublicEntry } from "~/lib/content";

const toDate = (value: string | null | undefined) => new Date(`${value ?? "2026-05-03"}T00:00:00.000Z`);

export async function GET(context: { site: URL }) {
  const projects = (await getCollection("projects")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/lab/${entry.slug}`,
  }));

  const buildLogs = (await getCollection("build-logs")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.date ?? entry.data.updatedAt ?? entry.data.createdAt),
    link: `/build-logs/${entry.slug}`,
  }));

  const notes = (await getCollection("notes")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/notes/${entry.slug}`,
  }));

  const tools = (await getCollection("tools")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/tools/${entry.slug}`,
  }));

  const decisions = (await getCollection("decisions")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/decisions/${entry.slug}`,
  }));

  const caseStudies = (await getCollection("case-studies")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/case-studies/${entry.slug}`,
  }));

  const workflows = (await getCollection("workflows")).filter(isPublicEntry).map((entry) => ({
    title: entry.data.title,
    description: entry.data.summary,
    pubDate: toDate(entry.data.updatedAt ?? entry.data.createdAt),
    link: `/workflows/${entry.slug}`,
  }));

  const items = [
    ...projects,
    ...buildLogs,
    ...notes,
    ...tools,
    ...decisions,
    ...caseStudies,
    ...workflows,
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: "Indie Tech Lab",
    description: "Build logs, tools, technical decisions, notes, and case studies from Indie Tech Lab.",
    site: context.site,
    items,
    customData: "<language>en</language>",
  });
}
