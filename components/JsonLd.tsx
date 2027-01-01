import { APP_URL, SITE_URL, absoluteUrl } from "@/lib/site";
import { homeFaqs, pricingFaqs } from "@/lib/site-faqs";
import { solutionAbsoluteUrl, type SeoLandingPage } from "@/lib/seo-landing-pages";

// Homepage — WebSite + Organization + SoftwareApplication
export function WebsiteJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "QuotVid",
              description: "AI-powered quote video generator for content creators",
              inLanguage: "en-US",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "QuotVid",
              url: SITE_URL,
              logo: {
                "@type": "ImageObject",
                url: absoluteUrl("/quotvid_white_logo.svg"),
                width: 150,
                height: 45,
              },
              sameAs: [
                "https://youtube.com/@quotvid",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                email: "hello@quotvid.com",
                contactType: "customer service",
                availableLanguage: [
                  "English", "Spanish", "French", "German", "Portuguese", "Italian",
                  "Turkish", "Dutch", "Polish", "Vietnamese", "Indonesian", "Thai",
                  "Chinese", "Japanese", "Korean", "Hindi", "Bengali", "Urdu",
                  "Arabic", "Persian", "Tamil", "Russian",
                ],
              },
            },
            {
              "@type": "SoftwareApplication",
              "@id": `${SITE_URL}/#app`,
              name: "QuotVid",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Web",
              description:
                "AI-powered quote video generator with auto-posting to YouTube and Pinterest. Two persona modes, Custom Studio with live phone preview, YouTube background picker, background library, accent colors, font size control, 22 languages with RTL support, 20 categories, 10+ video styles, and cloud video storage.",
              url: SITE_URL,
              screenshot: absoluteUrl("/hero-phones.png"),
              featureList: [
                "AI quote video generation",
                "YouTube Shorts auto-posting",
                "Pinterest Video Pin auto-posting",
                "Custom Studio with live preview",
                "20 content categories",
                "22 languages including RTL",
                "AI Persona Mode: automated daily video generation",
                "YouTube Background Picker: paste URL, pick a 30-second clip",
                "Personal Background Library: reuse clips without re-uploading",
                "Custom Accent Colors: up to 4 brand colors",
                "Font Size Control: Auto, Small, Medium, Large, X-Large",
                "Logo Watermark: position, size, opacity control",
                "Background Music Library + Custom Audio Upload",
                "1080×1920 Vertical Format for YouTube Shorts and Pinterest",
                "Download MP4 with Custom File Name",
                "Cloudflare R2 Cloud Video Storage",
              ],
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "USD",
                lowPrice: "0",
                highPrice: "10",
                offerCount: 2,
                offers: [
                  { "@type": "Offer", name: "Free for 5 days", price: "0", priceCurrency: "USD", description: "One automatic video a day, posted to YouTube or Pinterest. No credit card required." },
                  { "@type": "Offer", name: "Lifetime", price: "10", priceCurrency: "USD", description: "One $10 payment, no subscription. Unlimited videos, YouTube and Pinterest, Custom Studio, your own branding." },
                ],
              },
            },
          ],
        }),
      }}
    />
  );
}

// Homepage FAQ section
export function HomeFaqJsonLd() {
  const faqs = homeFaqs;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }}
    />
  );
}

// Pricing page — Product with full offers
export function PricingJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "QuotVid",
          description:
            "AI quote video studio for YouTube Shorts and Pinterest. Two persona modes, live phone preview, YouTube background picker, 22 languages, 20 categories, 10+ video styles, accent colors, background library, and cloud storage.",
          url: SITE_URL,
          image: absoluteUrl("/hero-phones.png"),
          brand: { "@type": "Brand", name: "QuotVid" },
          offers: [
            {
              "@type": "Offer",
              name: "Free for 5 days",
              price: "0",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/pricing`,
              description: "One automatic video a day, posted to YouTube or Pinterest. No credit card required.",
            },
            {
              "@type": "Offer",
              name: "Lifetime",
              price: "10",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${APP_URL}/pricing`,
              description: "One $10 payment, no subscription. Unlimited videos, YouTube and Pinterest, Custom Studio, your own branding.",
            },
          ],
        }),
      }}
    />
  );
}

// Pricing page FAQ
export function PricingFaqJsonLd() {
  const faqs = pricingFaqs;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }}
    />
  );
}

// Blog article
export function ArticleJsonLd({
  title,
  description,
  publishedAt,
  modifiedAt,
  slug,
  lang = "en",
}: {
  title: string;
  description: string;
  publishedAt: string;
  modifiedAt?: string;
  slug: string;
  lang?: string;
}) {
  const inLanguage = lang === "zh" ? "zh-Hans" : lang === "pt" ? "pt-BR" : lang;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          datePublished: publishedAt,
          dateModified: modifiedAt ?? publishedAt,
          inLanguage,
          author: {
            "@type": "Organization",
            name: "QuotVid",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "QuotVid",
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl("/quotvid_white_logo.svg"),
            },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE_URL}/blog/${slug}`,
          },
          url: `${SITE_URL}/blog/${slug}`,
          image: {
            "@type": "ImageObject",
            url: absoluteUrl("/og-image.png"),
            width: 1200,
            height: 630,
          },
        }),
      }}
    />
  );
}

/** Programmatic SEO solution pages — WebPage + FAQPage in one graph */
export function SolutionLandingJsonLd({ page }: { page: SeoLandingPage }) {
  const pageUrl = solutionAbsoluteUrl(page.slug);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: page.h1,
              description: page.description,
              inLanguage: "en-US",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#app` },
            },
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: page.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      }}
    />
  );
}

// Breadcrumb for inner pages
export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: item.url,
          })),
        }),
      }}
    />
  );
}
