export const metadata = {
  title: "HIV & Sexual Health Blog – Expert Articles",
  description:
    "Doctor-written guides on HIV treatment, PEP within 72 hours, PrEP, STI testing and men's sexual health from Dr. Vinod Raina Clinic, Delhi.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "HIV & Sexual Health Blog – Expert Articles | Dr. Vinod Raina Clinic",
    description:
      "Doctor-written guides on HIV treatment, PEP within 72 hours, PrEP, STI testing and men's sexual health from Dr. Vinod Raina Clinic, Delhi.",
    url: "/resources",
    type: "website",
    images: ["/og-image.jpg"],
  },
};

import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";
import VideoSection from "@/components/video/VideoSection";
import { VIDEOS } from "@/data/youtube";
import { getAllPosts } from "@/lib/actions";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function BlogIndexPage() {
  const dbPosts = await getAllPosts().catch(() => []);
  // DB posts first, then built-in posts (e.g. the PEP guide) that aren't in the DB yet; newest first
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));
  const posts = [...dbPosts, ...blogPosts.filter((p) => !dbSlugs.has(p.slug))].sort((a, b) =>
    String(b.date).localeCompare(String(a.date))
  );

  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Blog" }]} />
      <h1 className="text-3xl font-semibold mb-2">Clinic Blog</h1>
      <p className="text-foreground/80 mb-6 max-w-prose">Short, practical guides on HIV care, prevention, and sexual wellness—written for Delhi.</p>
      <div className="grid gap-5 sm:grid-cols-3">
        {posts.map((p) => (
          <article key={p.slug} className="card">
            <Link href={`/resources/${p.slug}`} className="block link-underline">
              <div className="relative h-40 w-full rounded-md overflow-hidden border border-black/10 mb-3">
                <Image src={p.cover} alt={p.title} fill className="object-cover" />
              </div>
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="text-sm text-foreground/70 mt-1">{p.excerpt}</p>
              <p className="text-xs text-foreground/50 mt-2">{new Date(p.date).toLocaleDateString()}</p>
            </Link>
          </article>
        ))}
      </div>

      <VideoSection
        title="Latest videos from Dr. Raina"
        videos={[...VIDEOS].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 6)}
      />
    </div>
  );
}
