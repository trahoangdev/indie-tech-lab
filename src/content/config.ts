import { defineCollection, z } from "astro:content";

const STATUS = [
  "Idea",
  "Building",
  "Live",
  "Paused",
  "Failed",
  "Killed",
  "Archived",
] as const;

const TYPE = [
  "Micro SaaS",
  "AI Tool",
  "Automation",
  "Developer Tool",
  "Web App",
  "Landing Page",
  "Chrome Extension",
  "API",
  "Template",
  "Interactive Demo",
  "Personal OS Module",
] as const;

const STACK = [
  // Languages
  "TypeScript",
  "JavaScript",
  "HTML",
  "CSS",
  // Frameworks and UI
  "Astro",
  "Next.js",
  "React",
  "Svelte",
  "Tailwind",
  "MDX",
  // Runtimes
  "Node.js",
  // Data
  "Local Storage",
  "SQLite",
  "PostgreSQL",
  "Supabase",
  // Hosting
  "Vercel",
  "Netlify",
] as const;

const CONTENT_TYPE = [
  "Experiment",
  "Tool",
  "Build Log",
  "Case Study",
  "Failure Analysis",
  "Tech Note",
  "AI Workflow",
  "Tech Decision",
  "Personal OS",
] as const;

const LIFECYCLE = [
  "Draft",
  "Review",
  "Published",
  "Updated",
  "Archived",
  "Retired",
] as const;

// ISO 8601 (YYYY-MM-DD) or null. Never "TBD".
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be ISO 8601 (YYYY-MM-DD)")
  .nullable();

const optionalUrl = z.string().url().nullable();

const baseMeta = {
  title: z.string().min(1),
  summary: z.string().max(160),
  createdAt: isoDate,
  updatedAt: isoDate,
  lifecycle: z.enum(LIFECYCLE).default("Published"),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
};

const projects = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("Experiment"),
    status: z.enum(STATUS),
    type: z.enum(TYPE),
    stack: z.array(z.enum(STACK)).default([]),
    startedAt: isoDate,
    buildTime: z.string().nullable().default(null),
    targetUsers: z.array(z.string()).default([]),
    demoUrl: optionalUrl,
    sourceUrl: optionalUrl,
    failureAnalysis: z.string().nullable().default(null), // slug of related case study
  }),
});

const buildLogs = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("Build Log"),
    project: z.string(), // project slug
    day: z.number().int().min(0).nullable().default(null),
    date: isoDate,
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("Tech Note"),
    relatedProject: z.string().nullable().default(null),
  }),
});

const workflows = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("AI Workflow"),
    tools: z.array(z.string()).default([]),
  }),
});

const decisions = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("Tech Decision"),
    decision: z.string(),
  }),
});

const caseStudies = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.enum(["Case Study", "Failure Analysis"]),
    project: z.string(), // related project slug
  }),
});

const tools = defineCollection({
  type: "content",
  schema: z.object({
    ...baseMeta,
    contentType: z.literal("Tool"),
    project: z.string().nullable().default(null),
  }),
});

export const collections = {
  projects,
  "build-logs": buildLogs,
  notes,
  workflows,
  decisions,
  "case-studies": caseStudies,
  tools,
};

export { STATUS, TYPE, STACK, CONTENT_TYPE, LIFECYCLE };
