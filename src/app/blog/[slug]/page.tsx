import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_ORIGIN, publishedPosts, publishedPost } from "@/lib/editorial-blog";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = publishedPost((await params).slug);
  if (!post) return { title: "Guide not found", robots: { index: false, follow: false } };
  const url = `${BLOG_ORIGIN}/blog/${post.slug}`;
  const image = { url: BLOG_ORIGIN + post.cover, width: 1200, height: 630, alt: post.alt };
  const title = `${post.seoTitle} | Apexa AI Labs`;
  return {
    title: { absolute: title },
    description: post.description,
    alternates: { canonical: url },
    authors: [{ name: "Apexa AI Labs", url: BLOG_ORIGIN }],
    keywords: [post.keyword, ...post.relatedKeywords],
    openGraph: { type: "article", title, description: post.description, url, images: [image], siteName: "Apexa AI Labs", locale: "en_GB", publishedTime: post.publishAt, modifiedTime: post.publishAt },
    twitter: { card: "summary_large_image", title, description: post.description, images: [image] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const now = Date.now();
  const post = publishedPost((await params).slug, now);
  if (!post) notFound();
  const url = `${BLOG_ORIGIN}/blog/${post.slug}`;
  const related = publishedPosts(now).filter((item) => item.slug !== post.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    url,
    headline: post.title,
    description: post.description,
    datePublished: post.publishAt,
    dateModified: post.publishAt,
    author: { "@type": "Organization", name: "Apexa AI Labs", url: BLOG_ORIGIN },
    publisher: { "@type": "Organization", name: "Apexa AI Labs", url: BLOG_ORIGIN },
    image: [BLOG_ORIGIN + post.cover],
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: post.category,
    inLanguage: "en-GB",
  };

  return (
    <article lang="en-GB" dir="ltr" className="mx-auto max-w-3xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-6 flex gap-2 text-sm text-foreground/70"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">Blog</Link></nav>
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/65">{post.category}</p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-foreground/75">Apexa AI Labs <span aria-hidden="true">·</span> <time dateTime={post.publishAt}>{dateFormat.format(new Date(post.publishAt))}</time></p>
      </header>
      <div className="mt-7 rounded-2xl border border-border bg-muted/50 px-5 py-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-foreground/70">Quick answer</p>
        <p className="text-base leading-7 text-foreground">{post.summary}</p>
      </div>
      <Image src={post.cover} alt={post.alt} width={1200} height={630} unoptimized className="mt-8 h-auto w-full rounded-2xl" />
      <p className="mt-8 text-lg leading-8 text-foreground/80">{post.intro}</p>
      {post.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="font-heading text-2xl font-bold text-foreground">{section.heading}</h2>
          {section.paragraphs.map((p) => <p key={p} className="mt-4 leading-8 text-foreground/80">{p}</p>)}
          {section.points.length > 0 && <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-foreground/80">{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}
        </section>
      ))}
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-bold">Frequently asked questions</h2>
        <dl className="mt-5 divide-y divide-border rounded-2xl border border-border">
          {post.faqs.map((faq) => <div key={faq.question} className="p-5"><dt className="font-semibold">{faq.question}</dt><dd className="mt-2 leading-7 text-foreground/75">{faq.answer}</dd></div>)}
        </dl>
      </section>
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold">Sources and further reading</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6">{post.links.map((link) => <li key={link.href}><a href={link.href} className="underline underline-offset-4">{link.label}</a></li>)}</ul>
      </section>
      {related.length > 0 && <section className="mt-10"><h2 className="font-heading text-2xl font-bold">More practical guides</h2><ul className="mt-4 space-y-2">{related.map((item) => <li key={item.slug}><Link href={`/blog/${item.slug}`} className="underline underline-offset-4">{item.title}</Link></li>)}</ul></section>}
      <aside className="mt-12 rounded-2xl border border-border bg-muted/50 p-6">
        <h2 className="font-heading text-xl font-bold">Discuss one workflow with Apexa</h2>
        <p className="mt-2 text-foreground/75">Tell us what your team does today and where the work gets stuck. Please leave out customer details.</p>
        <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold"><a href={WHATSAPP_URL} className="underline underline-offset-4">Message on WhatsApp</a><a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">Email Apexa</a></div>
      </aside>
    </article>
  );
}
