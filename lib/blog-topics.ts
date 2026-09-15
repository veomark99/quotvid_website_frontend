export type BlogTopic = {
  id: string;
  label: string;
};

export const BLOG_TOPICS: BlogTopic[] = [
  { id: "all", label: "All topics" },
  { id: "youtube", label: "YouTube Shorts" },
  { id: "pinterest", label: "Pinterest" },
  { id: "branding", label: "Branding & design" },
  { id: "automation", label: "Automation" },
  { id: "strategy", label: "Growth strategy" },
];

/** Infer topic from slug/tags for posts without explicit category frontmatter. */
export function inferBlogTopic(slug: string, tags: string[], category?: string): string {
  if (category) return category;
  const hay = `${slug} ${tags.join(" ")}`.toLowerCase();

  if (/pinterest|pin|board/.test(hay)) return "pinterest";
  if (/youtube|shorts|faceless|hook|background/.test(hay)) return "youtube";
  if (/brand|watermark|font|logo|color|studio/.test(hay)) return "branding";
  if (/automat|schedule|daily|capcut|pipeline/.test(hay)) return "automation";
  if (/niche|growth|metric|mistake|trial|vs-/.test(hay)) return "strategy";
  return "strategy";
}
