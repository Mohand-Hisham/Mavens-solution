import { Button } from "@/components/ui/button";
import { ChevronRight, Phone } from "lucide-react";

export function CTASection() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-hero-gradient p-8 text-center shadow-2xl lg:p-16">
          <div className="relative">
            <Phone className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              Ready for Predictable, Scalable Growth?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/70">
              Book a strategy call with our team. We'll discuss your goals, service areas, and create a custom plan for generating qualified leads and appointments.
            </p>
            <div className="mt-10">
              <Button variant="hero" size="xl" onClick={scrollToContact}>
                Book a Strategy Call
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/50">
              No commitment required. Learn how we can help your business grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
