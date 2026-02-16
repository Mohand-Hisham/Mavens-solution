import { 
  Target, 
  CalendarCheck, 
  TrendingUp, 
  BarChart3
} from "lucide-react";

const services = [
  {
    name: "Lead Generation",
    description: "Exclusive, intent-based leads for your specific service area. No shared leads — every prospect is yours alone.",
    icon: Target,
  },
  {
    name: "Appointment Setting",
    description: "Our team qualifies leads and books appointments directly on your calendar. You focus on closing.",
    icon: CalendarCheck,
  },
  {
    name: "Sales Support",
    description: "Follow-up sequences, pipeline management, and sales assistance to maximize your close rate.",
    icon: TrendingUp,
  },
  {
    name: "Campaign Management",
    description: "Full reporting, analytics, and ongoing optimization to continuously improve your results.",
    icon: BarChart3,
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-subtle-gradient">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">What We Do</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            End-to-End Lead Generation & Customer Engagement
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We handle everything from generating qualified leads to managing customer relationships — so you can focus on what you do best.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.name}
                className="group relative overflow-hidden rounded-2xl bg-card p-8 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
