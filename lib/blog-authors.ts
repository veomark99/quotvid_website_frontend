export type BlogAuthor = {
  slug: string;
  name: string;
  role: string;
  bio: string;
};

export const BLOG_AUTHORS: Record<string, BlogAuthor> = {
  "quotvid-editorial": {
    slug: "quotvid-editorial",
    name: "QuotVid Editorial",
    role: "Creator guides & platform strategy",
    bio: "The QuotVid editorial team publishes practical guides for YouTube Shorts and Pinterest creators. We test workflows inside QuotVid and document what actually works for daily quote video publishing.",
  },
  "marcus-reed": {
    slug: "marcus-reed",
    name: "Marcus Reed",
    role: "YouTube Shorts strategist",
    bio: "Marcus focuses on Shorts retention, hooks, and posting cadence for faceless quote channels. He has helped creators move from manual editing to automated daily publishing.",
  },
  "elena-vargas": {
    slug: "elena-vargas",
    name: "Elena Vargas",
    role: "Pinterest video specialist",
    bio: "Elena writes about Pinterest Idea Pins, board strategy, and vertical video SEO for quote and motivation niches.",
  },
};

export function getBlogAuthor(slug: string | undefined): BlogAuthor {
  if (slug && BLOG_AUTHORS[slug]) return BLOG_AUTHORS[slug];
  return BLOG_AUTHORS["quotvid-editorial"];
}
