export default function FinalCTA() {
  return (
    <section className="bg-section-dark relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(226,161,40,0.12),transparent_60%)]" />
      <div className="container relative mx-auto px-3 sm:px-4 text-center md:px-8">
        <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          See Your First Video{" "}
          <span className="text-gradient-gold">Before You Pay Anything.</span>
        </h2>
        <p className="mx-auto mb-8 sm:mb-10 max-w-xl text-sm sm:text-base text-muted-foreground">
          Create an account, and your first video starts right away. Use it free for 5 days. If it is not for you, do nothing and you will not be charged.
        </p>
        <a
          href="/pricing"
          className="animate-pulse-soft inline-block rounded-[10px] bg-gradient-gold px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:brightness-90 hover:scale-[1.02] shadow-[var(--shadow-brand)]"
        >
          Start Free →
        </a>
        <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-muted-foreground">
          ✓ 5 days free · ✓ No credit card · ✓ Then $10 once, no subscription
        </p>
      </div>
    </section>
  );
}
