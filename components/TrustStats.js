import { siteData } from "@/data/siteData";

export default function TrustStats() {
  return (
    <section aria-label="Professional highlights" className="bg-navy-950 py-8">
      <div className="section-shell grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
        {siteData.trustStats.map((stat) => (
          <div key={stat.label} className="bg-navy-950 px-6 py-7 text-center">
            <p className="font-serif text-3xl text-cream-50 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-cream-100/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
