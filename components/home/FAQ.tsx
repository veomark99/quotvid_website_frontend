"use client";

import { useState } from "react";

import { homeFaqs as faqs } from "@/lib/site-faqs";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-section-light py-14 sm:py-20 md:py-28">
      <div className="container mx-auto max-w-3xl px-3 sm:px-4 md:px-8">
        <h2 className="mb-8 sm:mb-12 text-center text-2xl sm:text-3xl font-bold tracking-tight text-light-heading md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-[12px] border border-[#1F2937] bg-card px-4 sm:px-6 transition-colors duration-150 hover:border-[#374151]">
              <button
                className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:text-white"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{f.q}</span>
                <span className={`ml-4 shrink-0 transition-colors duration-150 ${open === i ? 'text-[#e2a128]' : 'text-[#6B7280]'}`}>{open === i ? "−" : "+"}</span>
              </button>
              {/* Always in the HTML so search engines and AI assistants can read the answer. */}
              <div hidden={open !== i} className="pb-5 text-sm leading-relaxed text-[#9CA3AF]">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
