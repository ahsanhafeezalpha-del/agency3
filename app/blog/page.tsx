import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal, RevealChild } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Design systems, technical SEO, Next.js engineering, conversion optimization and brand — practical insight from the diggittale team.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function BlogPage() {
  const [featured, ...rest] = [...blogPosts].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="py-section">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Blog"
            title={
              <>
                Ideas, shipped. <span className="text-gradient">No fluff.</span>
              </>
            }
            subtitle="Practical deep dives on design, engineering and growth — written by the people who ship the work."
            align="center"
          />
        </Reveal>

        {/* Featured */}
        <Reveal className="mt-14">
          <Card className="group overflow-hidden p-0" interactive={false}>
            <div className="grid lg:grid-cols-2">
              <Link href={`/blog/${featured.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface lg:aspect-auto" aria-label={featured.title}>
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-3">
                  <Badge tone="brand">{featured.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.readingTime}
                  </span>
                </div>
                <h2 className="mt-4 text-h3 font-display font-bold">
                  <Link href={`/blog/${featured.slug}`} className="transition-colors hover:text-brand">{featured.title}</Link>
                </h2>
                <p className="mt-3 leading-relaxed text-text-secondary">{featured.excerpt}</p>
                <div className="mt-5 flex items-center gap-3">
                  <Image src={featured.author.avatar} alt="" width={36} height={36} className="h-9 w-9 rounded-full border border-border" />
                  <div className="text-sm">
                    <p className="font-medium text-text-primary">{featured.author.name}</p>
                    <p className="text-xs text-text-muted">{featured.author.role} · {formatDate(featured.date)}</p>
                  </div>
                </div>
                <Link href={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark">
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Card grid */}
        <Reveal stagger className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <RevealChild key={post.slug}>
              <Card className="group flex h-full flex-col overflow-hidden p-0">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-surface" aria-label={post.title}>
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out-quart group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <Badge tone="brand">{post.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-3 text-h4 font-display font-semibold">
                    <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-brand">{post.title}</Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{post.excerpt}</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                    <Image src={post.author.avatar} alt="" width={32} height={32} className="h-8 w-8 rounded-full border border-border" />
                    <div className="text-xs">
                      <p className="font-medium text-text-primary">{post.author.name}</p>
                      <p className="text-text-muted">{formatDate(post.date)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </RevealChild>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
