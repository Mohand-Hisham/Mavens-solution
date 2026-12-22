import { steps } from "@/content";

export function Process() {
  return (
    <section id="process" className="bg-frost">
      <div className="page py-20 lg:py-28">
        <h2 className="title max-w-2xl">From your service area to your calendar</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              {/* The logo's roof, with the step number under it. */}
              <span className="relative inline-grid w-16 justify-items-center pt-5 text-2xl font-bold">
                <svg viewBox="0 0 64 34" className="absolute inset-x-0 top-0 text-roof" aria-hidden>
                  <path d="M5 29 32 6l27 23" fill="none" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
                </svg>
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold leading-snug">{title}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
