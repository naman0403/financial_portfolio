import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getWhatsappUrl, siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream-50 pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(11,31,54,0.08),rgba(251,247,239,0))]" />
      <div className="section-shell relative grid min-h-[calc(100svh-5rem)] items-center gap-12 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:pb-20">
        <div className="fade-up max-w-3xl">
          <p className="eyebrow">{siteData.advisor.title}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-navy-950 sm:text-5xl lg:text-6xl">
            Investment and Insurance Guidance Through GROW WEALTH
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-charcoal/72 sm:text-lg">
            Dinesh Singh helps clients understand mutual funds, insurance, and
            other financial products with clear conversations, disciplined
            planning, and practical support.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-navy-950 px-6 py-4 text-sm font-semibold text-cream-50 shadow-premium transition hover:-translate-y-0.5 hover:bg-navy-800"
            >
              Schedule a Consultation
              <ArrowRight size={18} />
            </a>
            <a
              href={siteData.contact.openMutualFundAccountUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center rounded-full border border-navy-950/15 px-6 py-4 text-sm font-semibold text-navy-950 transition hover:border-gold-500 hover:bg-white/50"
            >
              Open Mutual Fund Account
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {siteData.highlights.slice(0, 3).map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-lg border border-navy-950/10 bg-white/55 px-4 py-3 text-sm text-charcoal/75"
              >
                <item.icon className="h-4 w-4 shrink-0 text-gold-500" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] fade-up lg:ml-auto">
          <div className="absolute -left-3 top-10 h-28 w-28 rounded-full border border-gold-500/25 sm:-left-8" />
          <div className="absolute -right-4 bottom-24 h-20 w-20 rounded-full bg-gold-300/20" />
          <div className="relative rounded-[2rem] border border-navy-950/10 bg-white p-3 shadow-premium">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-navy-900">
              <Image
                src={siteData.advisor.image}
                alt={siteData.advisor.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 left-5 right-5 rounded-xl border border-navy-950/10 bg-cream-50/95 p-4 shadow-soft backdrop-blur">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
              <div>
                <p className="text-sm font-semibold text-navy-950">
                  AMFI Registered MFD - {siteData.advisor.arn}
                </p>
                <p className="mt-1 text-xs leading-5 text-charcoal/65">
                  Investment and insurance distribution services under{" "}
                  {siteData.advisor.brand}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
