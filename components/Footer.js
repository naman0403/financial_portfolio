import { siteData } from "@/data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-cream-50">
      <div className="section-shell py-12">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <p className="font-serif text-2xl">{siteData.advisor.name}</p>
            <p className="mt-2 text-sm text-cream-100/65">
              {siteData.advisor.title} | {siteData.advisor.brand}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid gap-3">
            {siteData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring text-sm text-cream-100/72 transition hover:text-gold-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="text-sm leading-7 text-cream-100/70">
            <p>{siteData.contact.phone}</p>
            <p>{siteData.contact.email}</p>
            <p>{siteData.advisor.designation}</p>
            <p>{siteData.advisor.arn}</p>
          </div>
        </div>

        <div className="py-8">
          <p className="text-xs leading-6 text-cream-100/58">
            {siteData.disclaimer}
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-cream-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteData.advisor.name}. All rights reserved.</p>
          <p>Built for direct client sharing and easy Vercel deployment.</p>
        </div>
      </div>
    </footer>
  );
}
