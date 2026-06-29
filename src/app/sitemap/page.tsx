export const metadata = {
  title: "Sitemap | PROXC HR Solutions LLP",
  description: "Sitemap of PROXC HR Solutions website.",
};

export default function SitemapPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary via-primary-dark to-primary py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Sitemap
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="space-y-4">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
              { href: "/privacy-policy", label: "Privacy Policy" },
              { href: "/terms-of-service", label: "Terms of Service" },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-accent hover:text-accent-dark text-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
                <p className="text-muted text-sm">
                  https://proxchr.com{link.href === "/" ? "" : link.href}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
