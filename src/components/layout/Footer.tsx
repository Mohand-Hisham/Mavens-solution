import { Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer
      className="bg-primary text-primary-foreground"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container py-16 lg:py-20">
        <div className="flex flex-col items-center text-center space-y-6">
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2"
          >
            {/* <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center overflow-hidden">
              <img
                src={logo}
                alt="Mavens Solution logo"
                className="h-14 w-14 object-contain"
              />
            </div> */}
            <span className="font-heading font-bold text-2xl">
              Mavens Solution
            </span>
          </a>
          <p className="text-sm leading-6 text-primary-foreground/70 max-w-md">
            Your trusted partner for predictable growth. We deliver qualified
            leads and meaningful customer conversations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
              <Mail className="h-4 w-4 text-accent" />
              <span>mavenssolution@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-primary-foreground/70">
              <Phone className="h-4 w-4 text-accent" />
              <span>(469) 445-2133</span>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <p className="text-xs leading-5 text-primary-foreground/50 text-center">
            &copy; {new Date().getFullYear()} Mavens Solution. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
