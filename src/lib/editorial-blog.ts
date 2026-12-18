import { gunzipSync } from "node:zlib";
import { standaloneEditorialPosts } from "./editorial-standalone";

export const BLOG_ORIGIN = "https://www.apexaailabs.com";
export const BLOG_TITLE = "Practical AI and software guides";
export const BLOG_DESCRIPTION = "Practical guides for business owners buying, testing and handing over automation, AI agents, websites and custom software.";
export type EditorialLink = { label: string; href: string };
export type EditorialPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  keyword: string;
  relatedKeywords: string[];
  publishAt: string;
  cover: string;
  alt: string;
  summary: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; points: string[] }[];
  faqs: { question: string; answer: string }[];
  links: EditorialLink[];
};

let cached: EditorialPost[] | undefined;
function allPosts(): EditorialPost[] {
  if (cached) return cached;
  // The repo is public. Store unreleased copy in a server-only Vercel variable.
  const payload = process.env.APEXA_EDITORIAL_BATCH;
  if (!payload) return [];
  try {
    const data = JSON.parse(gunzipSync(Buffer.from(payload, "base64"), { maxOutputLength: 256 * 1024 }).toString("utf8")) as EditorialPost[];
    if (!Array.isArray(data)) return [];
    cached = data.filter((post) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) && Number.isFinite(Date.parse(post.publishAt)));
    return cached;
  } catch {
    // Fail closed on malformed input. Never send the draft payload to logs or browsers.
    return [];
  }
}

export function publishedPosts(now = Date.now()): EditorialPost[] {
  return [...allPosts(), ...standaloneEditorialPosts]
    .filter((post) => Date.parse(post.publishAt) <= now)
    .sort((a, b) => b.publishAt.localeCompare(a.publishAt));
}

export function publishedPost(slug: string, now = Date.now()): EditorialPost | undefined {
  return publishedPosts(now).find((post) => post.slug === slug);
}
