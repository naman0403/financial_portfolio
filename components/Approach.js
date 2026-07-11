import { siteData } from "@/data/siteData";

export default function Approach() {
  return (
    <section className="bg-navy-950 py-20 text-cream-50 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow">Why Work With Me</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              A calm process for decisions that deserve care.
            </h2>
            <p className="mt-5 text-base leading-8 text-cream-100/72">
              The approach is designed to make financial planning feel clear,
              structured, and personal across changing life stages.
            </p>
          </div>

          <div className="grid gap-4">
            {siteData.approach.map((item, index) => (
              <article
                key={item.title}
                className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:grid-cols-[4rem_1fr]"
              >
                <div className="font-serif text-4xl text-gold-300">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-cream-100/68">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
