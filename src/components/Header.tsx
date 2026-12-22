import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";
import { contact } from "@/content";

const links = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "Estimate", href: "#estimate" },
  { label: "Questions", href: "#faq" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="page flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width={52} height={39} />
          <span className="text-xl font-bold leading-none tracking-tight">Mavens Solution</span>
        </a>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="py-3 font-medium underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={contact.phoneLink}
            className="hidden min-h-12 items-center gap-2 px-3 font-semibold md:flex"
          >
            <Phone className="size-4 text-chimney" aria-hidden />
            {contact.phone}
          </a>
          <a href="#contact" className="btn btn-main hidden sm:inline-flex">
            Book a call
          </a>
          <button
            className="grid size-12 place-items-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="border-t border-line lg:hidden">
          <ul className="page py-3">
            {[...links, { label: "Book a call", href: "#contact" }].map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-medium"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={contact.phoneLink} className="block py-3 text-lg font-semibold text-chimney">
                Call {contact.phone}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
