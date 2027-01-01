import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PricingJsonLd, PricingFaqJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { pricingFaqs as faqs } from "@/lib/site-faqs";
import { APP_URL, OG_IMAGE_PATH, SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "QuotVid Pricing — Free for 5 Days, Then $10 Once" },
  description:
    "Use QuotVid free for 5 days without a credit card. Then pay $10 once for unlimited videos, Custom Studio, and both YouTube and Pinterest. No subscription.",
  keywords: ["QuotVid pricing", "YouTube automation trial", "Pinterest video trial", "quote video lifetime deal", "AI quote video generator"],
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: "QuotVid Pricing — Free for 5 Days, Then $10 Once",
    description: "Free for 5 days without a credit card. Then $10 once. No subscription.",
    url: `${SITE_URL}/pricing`,
    images: [{ url: absoluteUrl(OG_IMAGE_PATH), width: 1200, height: 630, alt: "QuotVid Pricing" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@quotvid",
    title: "QuotVid Pricing — Free for 5 Days, Then $10 Once",
    description: "Free for 5 days without a credit card. Then $10 once. No subscription.",
    images: [absoluteUrl(OG_IMAGE_PATH)],
  },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "for 5 days",
    desc: "See your own videos before you decide. No credit card.",
    cta: "Start Free with YouTube",
    ctaHref: `${APP_URL}/auth/signup?trial=youtube`,
    altCta: { label: "Prefer Pinterest? Start free there", href: `${APP_URL}/auth/signup?trial=pinterest` },
    highlight: true,
    features: [
      "1 automatic video a day",
      "Posts to YouTube Shorts or Pinterest",
      "20 topics, 22 languages",
      "QuotVid branding on videos",
      "5 days start when you connect your channel",
    ],
  },
  {
    name: "Lifetime",
    price: "$10",
    period: "one-time payment",
    desc: "Pay once and keep using it. No monthly fee.",
    cta: "Get Lifetime for $10",
    ctaHref: `${APP_URL}/pricing`,
    altCta: null,
    highlight: false,
    features: [
      "Unlimited videos a day",
      "Posts to both YouTube Shorts and Pinterest",
      "Custom Studio: use your own words",
      "Your own logo and name, no QuotVid branding",
      "20 topics, 22 languages",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <PricingJsonLd />
      <PricingFaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Pricing", url: `${SITE_URL}/pricing` },
        ]}
      />
      <Navbar />
      <main>
        <section className="bg-section-dark pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20">
          <div className="container mx-auto max-w-3xl px-3 sm:px-4 text-center md:px-8">
            <h1 className="mb-4 text-2xl sm:text-3xl font-extrabold tracking-tight md:text-5xl">
              Free for 5 days. <span className="text-gradient-gold">Then $10 once.</span>
            </h1>
            <p className="text-sm sm:text-lg text-muted-foreground">
              No credit card to start. No subscription later.
            </p>
          </div>
        </section>

        <section className="bg-section-dark py-12 sm:py-16">
          <div className="container mx-auto max-w-5xl px-3 sm:px-4 md:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-[14px] p-6 sm:p-8 flex flex-col ${
                    plan.highlight
                      ? "border-2 border-[#e2a128] bg-card shadow-[0_0_40px_rgba(226,161,40,0.18)]"
                      : "border border-[#1F2937] bg-card"
                  }`}
                >
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-foreground">{plan.name}</h2>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-foreground">{plan.price}</span>
                      <span className="mb-1 text-xs text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-muted-foreground">{plan.desc}</p>
                  </div>
                  <a
                    href={plan.ctaHref}
                    className={`block rounded-[10px] px-6 py-3 text-center text-sm font-bold transition-all duration-200 hover:scale-[1.02] ${
                      plan.highlight
                        ? "bg-gradient-gold text-white hover:brightness-90 shadow-[var(--shadow-brand)]"
                        : "border border-[#374151] text-[#E5E7EB] hover:bg-[#1F2937]"
                    }`}
                  >
                    {plan.cta}
                  </a>
                  <p className="mb-6 mt-2 min-h-[1.25rem] text-center text-xs text-muted-foreground">
                    {plan.altCta && (
                      <a href={plan.altCta.href} className="underline underline-offset-2 hover:text-foreground">
                        {plan.altCta.label}
                      </a>
                    )}
                  </p>
                  <ul className="space-y-2.5 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                        <span className="text-[#e2a128] font-bold shrink-0 mt-0.5">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-section-dark py-14 sm:py-20">
          <div className="container mx-auto max-w-3xl px-3 sm:px-4 md:px-8">
            <h2 className="mb-8 text-center text-xl sm:text-2xl font-bold">Pricing FAQ</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-[12px] border border-[#1F2937] bg-card p-4 sm:p-6">
                  <p className="mb-2 text-sm font-semibold text-foreground">{f.q}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
