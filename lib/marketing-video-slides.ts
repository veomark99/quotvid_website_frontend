/**
 * Real QuotVid exports for the marketing homepage carousel.
 * Same sources as quotvid_funnels funnel hero mosaic (media.quotvid.com).
 */

export type MarketingVideoSlide = {
  dayLabel: string;
  videoSrc: string;
};

export const marketingVideoSlides: readonly MarketingVideoSlide[] = [
  {
    dayLabel: "Dedication",
    videoSrc: "https://media.quotvid.com/videos/49/426.mp4",
  },
  {
    dayLabel: "Build in silence",
    videoSrc: "https://media.quotvid.com/videos/49/768.mp4",
  },
  {
    dayLabel: "Freedom",
    videoSrc: "https://media.quotvid.com/videos/49/777.mp4",
  },
  {
    dayLabel: "Modern mindset",
    videoSrc: "https://media.quotvid.com/videos/49/827.mp4",
  },
] as const;
