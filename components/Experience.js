import { Award, CircleDot } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Experience() {
  return (
    <section id="experience" className="bg-cream-50 py-20 sm:py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Experience & Credentials</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-950 sm:text-4xl">
            Verified profile details from the shared digital card.
          </h2>
          <p className="mt-5 text-base leading-8 text-charcoal/70">
            The listed role, ARN, products, and services are based on the
            provided vCard details. Additional qualifications can be added after
            verification.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-navy-950/10 bg-white p-5 shadow-soft sm:p-8">
          <div className="flex items-center gap-3 border-b border-navy-950/10 pb-5">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-navy-950 text-gold-300">
              <Award size={21} />
            </div>
            <div>
              <p className="font-semibold text-navy-950">
                Professional Profile
              </p>
              <p className="text-sm text-charcoal/62">
                Investment, insurance, products, and client services.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6">
            {siteData.experience.map((item) => (
              <article
                key={item.label}
                className="grid gap-4 border-l border-gold-500/35 pl-5 sm:grid-cols-[11rem_1fr]"
              >
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold-500">
                  <CircleDot size={14} />
                  {item.label}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy-950">
                    {item.value}
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-charcoal/66">
                    {item.detail}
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
