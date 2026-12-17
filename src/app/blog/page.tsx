import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_DESCRIPTION, BLOG_ORIGIN, BLOG_TITLE, publishedPosts } from "@/lib/editorial-blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: { canonical: `${BLOG_ORIGIN}/blog` },
  openGraph: { type: "website", locale: "en_GB", url: `${BLOG_ORIGIN}/blog`, title: BLOG_TITLE, description: BLOG_DESCRIPTION, siteName: "Apexa AI Labs" },
};

export default function BlogPage() {
  const posts = publishedPosts();
  return (
    <section lang="en-GB" dir="ltr" className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
      <header className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-foreground/65">Apexa AI Labs · Insights</p>
        <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">{BLOG_TITLE}</h1>
        <p className="mt-5 text-lg leading-8 text-foreground/75">{BLOG_DESCRIPTION}</p>
      </header>
      {posts.length === 0 ? <p className="rounded-2xl border border-border px-6 py-6 text-foreground/75">Our first guides are on the way.</p> : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} className="overflow-hidden rounded-2xl border border-border bg-card">
              <Link href={`/blog/${post.slug}`} className="group block h-full hover:bg-muted/25 focus-visible:outline-2 focus-visible:outline-primary">
                <Image src={post.cover} alt="" width={1200} height={630} unoptimized className="aspect-[1200/630] w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground/65">{post.category}</p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-foreground group-hover:underline">{post.title}</h2>
                  <p className="mt-3 leading-7 text-foreground/75">{post.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
