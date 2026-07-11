import { ExternalLink, Mail, MessageCircle, PhoneCall } from "lucide-react";
import { getWhatsappUrl, siteData } from "@/data/siteData";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream-50 py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-950 sm:text-4xl">
              Start with a clear conversation.
            </h2>
            <p className="mt-5 text-base leading-8 text-charcoal/70">
              Call, email, or send a WhatsApp message to discuss investment,
              insurance, or mutual fund account support.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteData.contact.phoneHref}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-navy-950 px-6 py-4 text-sm font-semibold text-cream-50 shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800"
              >
                <PhoneCall size={18} />
                Call Now
              </a>
              <a
                href={getWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-navy-950/15 bg-white px-6 py-4 text-sm font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:border-gold-500"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            </div>
            <a
              href={siteData.contact.openMutualFundAccountUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-500/45 bg-white px-6 py-4 text-sm font-semibold text-navy-950 transition hover:-translate-y-0.5 hover:border-gold-500 sm:w-auto"
            >
              <ExternalLink size={18} />
              Open Mutual Fund Account
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteData.contactCards.map((item) => {
              const card = (
                <article className="h-full rounded-lg border border-navy-950/10 bg-white p-5 shadow-[0_10px_40px_rgba(7,20,37,0.04)]">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-cream-100 text-gold-500">
                    <item.icon size={20} />
                  </div>
                  <h3 className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-charcoal/52">
                    {item.label}
                  </h3>
                  <p className="mt-2 break-words text-base font-semibold text-navy-950">
                    {item.value}
                  </p>
                </article>
              );

              if (item.label === "Location") {
                return (
                  <a
                    key={item.label}
                    href={siteData.contact.locationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring block rounded-lg transition hover:-translate-y-0.5"
                  >
                    {card}
                  </a>
                );
              }

              return <div key={item.label}>{card}</div>;
            })}
            <a
              href={siteData.contact.emailHref}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-gold-500/35 bg-navy-950 px-5 py-4 text-sm font-semibold text-cream-50 transition hover:bg-navy-800 sm:col-span-2"
            >
              <Mail size={18} />
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
