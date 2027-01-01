"use client";

import Image from "next/image";
import RealVideosCarousel from "@/components/home/RealVideosCarousel";

export default function ProductPreview() {
  return (
    <section className="bg-section-dark py-14 sm:py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-3 sm:px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-12">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl">
            See What QuotVid Makes.{" "}
            <span className="text-gradient-gold">Real Exports.</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            These are videos made with QuotVid, shown as they come out: 1080×1920, ready for YouTube Shorts and Pinterest.
          </p>
        </div>

        <div className="relative mb-10 sm:mb-16">
          <RealVideosCarousel />
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-[#1F2937] shadow-xl">
          <div className="relative h-64 sm:h-80 md:h-96 w-full">
            <Image
              src="/screenshots/stills/still-07.png"
              alt="Finished QuotVid quote video frame in vertical 1080×1920 format"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          </div>
          <div className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-16">
            <div className="max-w-lg">
              <p className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#e2a128]">
                Built for Daily Creators
              </p>
              <h3 className="mb-4 text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight">
                Keep Posting on Your Busy Days Too.
              </h3>
              <p className="mb-6 text-xs sm:text-sm text-white/80 leading-relaxed">
                A new video is made each day in your chosen style and posted at the time you set. You can see every video in your dashboard.
              </p>
              <a
                href="/pricing"
                className="inline-block rounded-[10px] bg-gradient-gold px-5 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:brightness-90 hover:scale-[1.02] shadow-[var(--shadow-brand)]"
              >
                Start Free →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
