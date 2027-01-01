export type BlogAuthor = {
  slug: string;
  name: string;
  role: string;
  bio: string;
};

/** Only name people here who really wrote the post. */
const QUOTVID: BlogAuthor = {
  slug: "quotvid-editorial",
  name: "QuotVid",
  role: "From the maker of QuotVid",
  bio: "Practical guides on making and posting quote videos for YouTube Shorts and Pinterest, published by QuotVid, a small independent product.",
};

export function getBlogAuthor(): BlogAuthor {
  return QUOTVID;
}
