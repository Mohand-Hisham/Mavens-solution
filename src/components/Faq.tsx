import { Plus } from "lucide-react";
import { faqs } from "@/content";

export function Faq() {
  return (
    <section id="faq" className="page grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
      <h2 className="title">Questions contractors ask us</h2>
      <div className="border-t border-line">
        {faqs.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold leading-snug [&::-webkit-details-marker]:hidden">
              {question}
              <Plus className="size-6 shrink-0 text-chimney transition-transform group-open:rotate-45" aria-hidden />
            </summary>
            <p className="max-w-2xl pb-6">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
