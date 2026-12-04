import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { blogPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
      images: [{ url: post.image, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.image] },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  // JSON-LD Article structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${siteConfig.url}${post.image}`,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: `${siteConfig.url}/favicon.svg` } },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <article className="py-section">
      <div className="container-page max-w-3xl">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All posts
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="brand">{post.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime}
            </span>
            <time dateTime={post.date} className="text-xs text-text-muted">{formatDate(post.date)}</time>
          </div>
          <h1 className="mt-4 text-h1 font-display font-bold">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">{post.excerpt}</p>
          <div className="mt-6 flex items-center gap-3">
            <Image src={post.author.avatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full border border-border" />
            <div className="text-sm">
              <p className="font-semibold text-text-primary">{post.author.name}</p>
              <p className="text-text-muted">{post.author.role}</p>
            </div>
          </div>
        </header>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface shadow-card">
          <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
        </div>

        <div className="prose mt-10 max-w-none space-y-6 leading-relaxed text-text-secondary">
          {post.body.map((p, i) => (
            <p key={i} className="text-base">{p}</p>
          ))}
        </div>
      </div>

      {/* More posts */}
      <div className="container-page mt-16 max-w-3xl">
        <section aria-label="More articles" className="border-t border-border pt-12">
          <h2 className="text-h4 font-display font-semibold">Keep reading</h2>
          <div className="mt-5 space-y-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/blog/${o.slug}`}
                className="group flex items-center justify-between rounded-lg border border-border bg-elevated p-4 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-elevated"
              >
                <div>
                  <p className="text-xs text-text-muted">{o.category}</p>
                  <p className="mt-1 font-medium text-text-primary transition-colors group-hover:text-brand">{o.title}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
