/** One source for the visible FAQs and their structured data, so they cannot drift apart. */
export type SiteFaq = { q: string; a: string };

export const homeFaqs: readonly SiteFaq[] = [
  {
    q: "What does QuotVid do?",
    a: "QuotVid makes vertical quote videos and posts them for you. You choose a topic, a language and a style. Each day it writes a quote, turns it into a 1080×1920 video with music, and posts it to YouTube Shorts or Pinterest at the time you set.",
  },
  {
    q: "How much does QuotVid cost?",
    a: "You can use it free for 5 days without a credit card. After that it is $10, paid once. There is no monthly subscription.",
  },
  {
    q: "What do I get in the free 5 days?",
    a: "One automatic video a day, posted to one platform: YouTube or Pinterest. Free videos carry QuotVid branding. The 5 days start when you connect your channel, not when you sign up.",
  },
  {
    q: "Which platforms can QuotVid post to?",
    a: "YouTube Shorts and Pinterest. For Instagram, TikTok or Facebook, download the video and upload it yourself.",
  },
  {
    q: "Can I use my own words?",
    a: "Yes, on the Lifetime plan. Custom Studio lets you write your own quote, upload your own background, add your logo, and see the result on a phone preview before you make the video.",
  },
  {
    q: "Is it safe to connect my YouTube or Pinterest account?",
    a: "You sign in on the official YouTube or Pinterest page, so we never see your password. Access tokens are stored with AES-256 encryption, and you can disconnect at any time from your dashboard.",
  },
  {
    q: "Do I need video editing skills?",
    a: "No. QuotVid writes the quote, sets the text and music, and makes the video. You can change the style whenever you like.",
  },
  {
    q: "How long are my videos kept?",
    a: "Automatic videos are kept for 7 days, so download the ones you want to keep. Custom Studio videos stay until you delete them.",
  },
];

export const pricingFaqs: readonly SiteFaq[] = [
  {
    q: "Is it really free to start?",
    a: "Yes. You get 5 days with one automatic video a day. No credit card is needed.",
  },
  {
    q: "When do the 5 days start?",
    a: "When you connect YouTube or Pinterest, not when you sign up. Your first video starts as soon as your account is ready.",
  },
  {
    q: "Can I use both platforms for free?",
    a: "The free 5 days cover one platform, YouTube or Pinterest. The Lifetime plan includes both.",
  },
  {
    q: "What happens after 5 days?",
    a: "Automatic videos and posting stop. Nothing is charged. If you want to continue, you pay $10 once.",
  },
  {
    q: "Is there a monthly fee?",
    a: "No. The Lifetime plan is a single $10 payment, not a subscription.",
  },
  {
    q: "How can I pay?",
    a: "By credit card (Visa, Mastercard, Amex) or PayPal. Payments are handled by Lemon Squeezy, so we never see your card number.",
  },
  {
    q: "Can I get a refund?",
    a: "All sales are final, so please use the free 5 days first to check that QuotVid suits you.",
  },
];
