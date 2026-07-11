import Image from "next/image";
import { siteData } from "@/data/siteData";

export default function About() {
  return (
    <section id="about" className="bg-cream-50 py-20 sm:py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-gold-500/25" />
          <div className="relative overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-soft">
            <div className="relative aspect-[4/4.7]">
              <Image
                src={siteData.advisor.image}
                alt={siteData.advisor.imageAlt}
                fill
                sizes="(min-width: 1024px) 460px, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">About Me</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-950 sm:text-4xl">
            Investment and insurance distribution with a personal, long-term view.
          </h2>
          <p className="mt-6 text-base leading-8 text-charcoal/72">
            {siteData.advisor.biography}
          </p>
          <p className="mt-5 text-base leading-8 text-charcoal/72">
            {siteData.advisor.philosophy}
          </p>

          <div className="mt-8 border-l-2 border-gold-500 pl-5">
            <p className="font-serif text-2xl text-navy-950">
              {siteData.advisor.name}
            </p>
            <p className="mt-1 text-sm text-charcoal/62">
              {siteData.advisor.designation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
