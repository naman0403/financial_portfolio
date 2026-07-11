import { siteData } from "@/data/siteData";

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Services</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-950 sm:text-4xl">
            Advisory support for important financial decisions.
          </h2>
          <p className="mt-5 text-base leading-8 text-charcoal/70">
            Product and service areas are based on the shared digital card for
            GROW WEALTH and should be kept aligned with verified distributor
            scope.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.services.map((service) => (
            <article
              key={service.title}
              className="group rounded-lg border border-navy-950/10 bg-cream-50 p-6 shadow-[0_0_0_rgba(0,0,0,0)] transition duration-300 hover:-translate-y-1 hover:border-gold-500/45 hover:shadow-soft"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-navy-950 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-navy-950">
                <service.icon size={22} />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-navy-950">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/68">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
