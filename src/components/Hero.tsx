import { stats } from "@/content";
import { BookingCalendar } from "./BookingCalendar";

export function Hero() {
  return (
    <section id="top" className="on-dark bg-roof text-white">
      <div className="page grid items-center gap-12 py-12 lg:grid-cols-[1fr_1.08fr] lg:py-20">
        <div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)]">
            Homeowners ready to hire, booked on your calendar
          </h1>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/90">
            We find leads for home service companies, check that they fit, and set the appointment.
            You show up and close.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-bright min-h-14 text-lg">
              Book a strategy call
            </a>
            <a
              href="#process"
              className="btn min-h-14 border border-white/50 text-lg hover:bg-white/10"
            >
              See how it works
            </a>
          </div>
        </div>
        <BookingCalendar />
      </div>
      <div className="page">
        <dl className="grid grid-cols-3 gap-4 border-t border-white/20 py-7">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end sm:flex-row-reverse sm:items-baseline sm:gap-3">
            <dt className="leading-tight text-white/90">{label}</dt>
            <dd className="text-3xl font-bold tracking-tight sm:text-4xl">{value}</dd>
          </div>
        ))}
        </dl>
      </div>
    </section>
  );
}
