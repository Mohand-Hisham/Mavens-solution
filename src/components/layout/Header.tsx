import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import logo from "@/assets/logo.png";

const navigation = [
  { name: "Services", href: "#services" },
  { name: "How It Works", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (href: string) => {
    // If not on home page, navigate home first then scroll
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <nav
        className=" h-20 sm:h-32 container flex items-center justify-between md:-mb-5"
        aria-label="Global"
      >
        <div className="flex flex-1 items-center min-w-0">
          <a
            href="#"
            className="-m-1.5 p-1.5 flex items-center"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-fit shrink-0">
              <img
                src={logo}
                alt="Mavens Solution logo"
                className="h-24 w-auto sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-lg object-contain block"
              />
            </div>

            <div className="flex flex-col justify-center items-center min-w-0 md:-ml-2">
              <span className="font-heading font-bold text-[1.4rem] sm:text-2xl md:text-3xl text-foreground truncate">
                Mavens
              </span>
              <span className="text-[hsl(159.88deg_83.92%_39.02%)] text-center hidden sm:block tracking-[0.25em] text-sm">
                Solution
              </span>
            </div>
          </a>
        </div>

        <div className="hidden lg:flex md:gap-x-8">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-lg font-medium transition-colors hover:text-accent text-muted-foreground"
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex flex-1 justify-end gap-x-4">
          <Button
            variant="nav-cta"
            size="sm"
            className="md:size-default  text-lg sm:py-6 sm:px-4"
            onClick={() => scrollToSection("#contact")}
          >
            <span className="hidden sm:block ">Book a Strategy Call</span>
            <span className="sm:hidden py-4 px-2 text-base">Contact</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </nav>
    </header>
  );
}
