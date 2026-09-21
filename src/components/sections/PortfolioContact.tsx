// Simple contact block for /portfolio (hiring managers and clients). The homepage keeps the
// studio ContactSection with the project form and booking link.
export default function PortfolioContact() {
  return (
    <section id="contactme" className="bg-white text-neutral-900 border-t border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <p className="text-neutral-500 text-xs uppercase tracking-[0.3em] font-medium mb-4">
          Get in touch
        </p>
        <h2
          className="text-neutral-900 font-bold leading-tight tracking-tight mb-4"
          style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
        >
          Let&rsquo;s talk.
        </h2>
        <p className="text-neutral-600 text-lg mb-8 max-w-lg">
          Hiring for a product design role, or have something you want built? Email is the fastest way to reach me.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="mailto:michaelaustindavis@icloud.com"
            className="inline-flex items-center gap-2 bg-neutral-900 text-white rounded-full px-8 py-3.5 font-semibold text-sm uppercase tracking-[0.15em] transition-all duration-200 hover:bg-neutral-800"
          >
            Email me
          </a>
          <a
            href="/Michael_Davis_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 text-sm font-medium uppercase tracking-[0.15em] transition-colors"
          >
            Resume
          </a>
          <a
            href="https://linkedin.com/in/michaelausdavis"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 text-sm font-medium uppercase tracking-[0.15em] transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-neutral-500 text-sm mt-16 pt-8 border-t border-neutral-200">
          Michael Davis &middot; Salt Lake City &middot; 2026
        </p>
      </div>
    </section>
  );
}
