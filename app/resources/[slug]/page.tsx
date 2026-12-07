import { blogPosts } from "@/data/blog";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import DoctorAvatar from "@/components/DoctorAvatar";
import { getPostBySlug } from "@/lib/actions";
import { absoluteUrl, buildArticleJsonLd } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dbPost = await getPostBySlug(slug).catch(() => null);
  const post = dbPost ?? blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Blog Post", description: "Blog post" };
  }

  const canonical = `/resources/${slug}`;
  return {
    title: post.title,
    description: post.excerpt || "Evidence-based men's health and HIV care article.",
    keywords: post.tags?.length ? post.tags : undefined,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: absoluteUrl(canonical),
      publishedTime: post.date,
      authors: ["Dr. Vinod Raina"],
      ...(post.cover ? { images: [{ url: absoluteUrl(post.cover), alt: post.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      ...(post.cover ? { images: [absoluteUrl(post.cover)] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dbPost = await getPostBySlug(slug).catch(() => null);
  const post = dbPost ?? blogPosts.find((p) => p.slug === slug);

  if (!post) return <div className="container-page section">Post not found.</div>;

  const pageUrl = absoluteUrl(`/resources/${slug}`);
  const articleSchema = buildArticleJsonLd({
    title: post.title,
    description: post.excerpt,
    url: pageUrl,
    image: post.cover,
    datePublished: post.date,
    dateModified: post.date,
    tags: post.tags,
  });

  return (
    <div className="container-page section">
      <JsonLd data={articleSchema} />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/resources", label: "Blog" }, { label: post.title }]} />
      <h1 className="text-3xl font-semibold mb-2">{post.title}</h1>
      <p className="flex flex-wrap items-center gap-2 text-sm text-foreground/70 mb-4">
        <DoctorAvatar size={32} /> Medically reviewed by <strong>Dr. Vinod Raina</strong> · {new Date(post.date).toLocaleDateString("en-IN")}
      </p>
      {post.cover && (
        <div className="rounded-xl overflow-hidden border border-black/10 mb-6 relative h-64">
          <Image src={post.cover} alt={post.title} fill sizes="(max-width: 640px) 100vw, 1200px" className="object-cover" />
        </div>
      )}
      <article className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: post.html }} />
    </div>
  );
}
