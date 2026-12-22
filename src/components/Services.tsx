import { services } from "@/content";

export function Services() {
  return (
    <section id="services" className="page grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
      <div>
        <h2 className="title">We handle the chase, you do the work</h2>
        <p className="mt-5 max-w-md text-lg">
          One team from the first click to the confirmed visit, so nothing gets lost between a form
          and your phone.
        </p>
      </div>
      <dl className="border-t border-line">
        {services.map(({ name, text }) => (
          <div key={name} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
            <dt className="text-xl font-bold leading-snug">{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
