import { MapPin, Filter, CalendarCheck, LineChart } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Define Your Territory",
    description: "We work with you to identify your ideal service areas, customer profiles, and campaign goals.",
    icon: MapPin,
  },
  {
    step: "02",
    title: "Qualify Every Lead",
    description: "Our team screens and qualifies prospects based on your criteria — budget, timeline, and project scope.",
    icon: Filter,
  },
  {
    step: "03",
    title: "Book Appointments",
    description: "Qualified leads are scheduled directly on your calendar. You receive all relevant details before each meeting.",
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Optimize & Scale",
    description: "We analyze performance data and continuously refine campaigns to improve lead quality and volume.",
    icon: LineChart,
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-background">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">Our Process</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A Proven System for Predictable Growth
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our streamlined process ensures you get qualified appointments without the hassle of managing complex marketing campaigns.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="relative text-center"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-gradient-to-r from-accent/50 to-accent/10 lg:block" />
                )}
                
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                  <step.icon className="h-7 w-7" />
                </div>
                <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-accent">
                  Step {step.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
