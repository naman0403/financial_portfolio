import Image from "next/image";
import { Quote } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function PersonalMessage() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid overflow-hidden rounded-2xl border border-navy-950/10 bg-cream-50 shadow-soft lg:grid-cols-[0.7fr_1.3fr]">
          <div className="relative min-h-[300px]">
            <Image
              src={siteData.advisor.image}
              alt={siteData.advisor.imageAlt}
              fill
              sizes="(min-width: 1024px) 420px, 92vw"
              className="object-cover"
            />
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <Quote className="h-10 w-10 text-gold-500" aria-hidden="true" />
            <blockquote className="mt-6 font-serif text-2xl leading-snug text-navy-950 sm:text-3xl">
              My approach is simple: understand your goals, explain your
              options clearly, and help you make informed financial decisions
              with confidence.
            </blockquote>
            <div className="mt-8">
              <p className="font-semibold text-navy-950">
                {siteData.advisor.name}
              </p>
              <p className="mt-1 text-sm text-charcoal/62">
                {siteData.advisor.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
