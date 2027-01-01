import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BLOG_AUTHORS } from "@/lib/blog-authors";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About the QuotVid Blog — Editorial Standards & Creator Guides" },
  description:
    "Learn who writes QuotVid's YouTube Shorts and Pinterest guides, our editorial standards, and how we test quote video workflows before publishing.",
  alternates: { canonical: `${SITE_URL}/blog/about` },
};

export default function BlogAboutPage() {
  const authors = Object.values(BLOG_AUTHORS);

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-section-dark pt-28 pb-10 sm:pt-32 sm:pb-12 md:pt-40">
          <div className="container mx-auto max-w-3xl px-3 sm:px-4 md:px-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#e2a128]">QuotVid Blog</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight md:text-4xl">About Our Creator Guides</h1>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground">
              Independent, practical resources for publishing quote videos on YouTube Shorts and Pinterest — written for creators, not algorithms alone.
            </p>
          </div>
        </section>

        <section className="bg-section-light py-12 sm:py-16">
          <div className="container mx-auto max-w-3xl px-3 sm:px-4 md:px-8 space-y-10">
            <div>
              <h2 className="mb-3 text-lg font-bold text-light-heading">What we publish</h2>
              <p className="text-sm leading-relaxed text-light-body">
                The QuotVid blog covers quote video strategy, platform-specific posting workflows, branding, and automation. Every guide is written to stand alone — you should get value even if you never create an account. We focus exclusively on <strong>YouTube Shorts</strong> and <strong>Pinterest</strong>, matching what QuotVid supports today.
              </p>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-light-heading">Editorial standards</h2>
              <ul className="list-disc space-y-2 pl-5 text-sm text-light-body">
                <li>Original outlines and examples — not scraped or spun from other sites</li>
                <li>Workflows tested inside QuotVid before we recommend them</li>
                <li>Platform claims aligned with official YouTube and Pinterest documentation where relevant</li>
                <li>Updates noted with <em>last updated</em> dates when guides change materially</li>
                <li>Clear distinction between educational content and product features</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-light-heading">Who writes the guides</h2>
              <div className="space-y-4">
                {authors.map((author) => (
                  <div key={author.slug} className="rounded-[12px] border border-[#1F2937] bg-[rgba(255,255,255,0.02)] p-5">
                    <p className="font-semibold text-light-heading">{author.name}</p>
                    <p className="text-xs text-[#e2a128]">{author.role}</p>
                    <p className="mt-2 text-sm text-light-body">{author.bio}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold text-light-heading">Advertising & analytics</h2>
              <p className="text-sm leading-relaxed text-light-body">
                Selected blog posts may display Google AdSense ads. We use analytics (Google Analytics, PostHog, Microsoft Clarity) to understand which guides help creators most. See our{" "}
                <Link href="/privacy" className="text-[#e2a128] hover:underline">
                  Privacy Policy
                </Link>{" "}
                for details.
              </p>
            </div>

            <div className="rounded-[12px] border border-[rgba(226,161,40,0.30)] bg-[rgba(226,161,40,0.06)] p-6 text-center">
              <p className="text-sm font-semibold text-light-heading">Browse all guides</p>
              <Link href="/blog" className="mt-3 inline-block text-sm font-bold text-[#e2a128] hover:underline">
                ← Back to blog index
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
