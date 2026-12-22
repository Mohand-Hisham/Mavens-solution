import { contact } from "@/content";

export function Footer() {
  return (
    <footer className="on-dark bg-navy text-white">
      <div className="page flex flex-col gap-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-bold tracking-tight">Mavens Solution</p>
          <p className="mt-2 max-w-sm text-white/85">
            Exclusive leads and booked appointments for home service companies.
          </p>
        </div>
        <address className="flex flex-col not-italic sm:items-end">
          <a href={contact.phoneLink} className="py-2 font-semibold underline-offset-4 hover:underline">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="py-2 underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </address>
      </div>
      <div className="page">
        <p className="border-t border-white/20 py-5 text-[0.9375rem] text-white/85">
          © {new Date().getFullYear()} Mavens Solution
        </p>
      </div>
    </footer>
  );
}
