import { Button } from "@/components/ui/button";
import { ChevronRight, TrendingUp, Users, Shield } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-hero-gradient py-24 lg:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm text-primary-foreground/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
              </span>
              Trusted by 10+ Home Service Companies
            </div>
          </div>

          <h1
            className="animate-fade-up text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            Predictable Leads.{" "}
            <span className="text-accent">Qualified Conversations.</span>{" "}
            Scalable Growth.
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/70"
            style={{ animationDelay: "0.2s" }}
          >
            We help home service businesses generate exclusive, intent-based
            leads and manage the entire customer conversation — from first
            contact to booked appointment.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              variant="hero"
              size="xl"
              onClick={() => scrollToSection("#contact")}
            >
              Book a Strategy Call
              <ChevronRight className="h-5 w-5" />
            </Button>
            <Button
              variant="hero-outline"
              size="xl"
              onClick={() => scrollToSection("#process")}
            >
              See How It Works
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-up mx-auto mt-16 max-w-4xl"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur">
              <TrendingUp className="h-8 w-8 text-accent" />
              <span className="mt-4 text-3xl font-bold text-primary-foreground">
                5k+
              </span>
              <span className="mt-1 text-sm text-primary-foreground/60">
                Leads Delivered
              </span>
            </div>
            <div className="flex flex-col items-center rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur">
              <Users className="h-8 w-8 text-accent" />
              <span className="mt-4 text-3xl font-bold text-primary-foreground">
                10+
              </span>
              <span className="mt-1 text-sm text-primary-foreground/60">
                Partner Companies
              </span>
            </div>
            <div className="flex flex-col items-center rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur">
              <Shield className="h-8 w-8 text-accent" />
              <span className="mt-4 text-3xl font-bold text-primary-foreground">
                98%
              </span>
              <span className="mt-1 text-sm text-primary-foreground/60">
                Client Retention Rate
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
