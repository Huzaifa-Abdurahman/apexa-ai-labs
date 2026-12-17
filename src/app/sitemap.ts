import type { MetadataRoute } from "next";
import { BLOG_ORIGIN, publishedPosts } from "@/lib/editorial-blog";
import { SERVICE_SLUGS } from "@/lib/service-slugs";
import { absoluteUrl, PAGE_SEO } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const servicePages = SERVICE_SLUGS.map((slug) => ({
    url: absoluteUrl(`/services/${slug}`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const posts = publishedPosts();

  return [
    { url: `${BLOG_ORIGIN}/blog`, changeFrequency: "daily" },
    ...posts.map((post) => ({ url: `${BLOG_ORIGIN}/blog/${post.slug}`, lastModified: new Date(post.publishAt), changeFrequency: "monthly" as const })),
    {
      url: absoluteUrl(PAGE_SEO.home.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl(PAGE_SEO.services.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...servicePages,
    {
      url: absoluteUrl(PAGE_SEO.industries.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl(PAGE_SEO.projects.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl(PAGE_SEO.about.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl(PAGE_SEO.aiTrainings.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl(PAGE_SEO.contact.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl(PAGE_SEO.privacy.path),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl(PAGE_SEO.terms.path),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl(PAGE_SEO.cookies.path),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.35,
    },
  ];
}
