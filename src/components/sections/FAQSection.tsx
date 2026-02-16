import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How is this different from a pay-per-lead service?",
    answer: "Unlike pay-per-lead services that sell the same leads to multiple companies, we work exclusively with you to generate and nurture leads specifically for your business. Our leads are never shared or resold. We focus on building a sustainable pipeline with prospects who are genuinely interested in your services, resulting in higher conversion rates and better ROI.",
  },
  {
    question: "How soon can I start seeing results?",
    answer: "Most clients begin seeing qualified appointments within the first 2-3 weeks of launching their campaign. The exact timeline depends on your target market, service offerings, and campaign complexity. We focus on quality over quantity, ensuring each lead is properly qualified before booking appointments with your team.",
  },
  {
    question: "How do you qualify leads before booking an appointment?",
    answer: "Our qualification process includes verifying the prospect's genuine interest in your services, confirming they're the decision-maker or have buying authority, understanding their timeline and budget expectations, and ensuring they're within your service area. We use a multi-touch approach combining phone conversations and follow-ups to ensure only serious prospects make it to your calendar.",
  },
  {
    question: "What happens if an appointment cancels or no-shows?",
    answer: "We understand that cancellations and no-shows happen. Our team actively manages confirmations and reminders to minimize these occurrences. When they do happen, we work to reschedule the appointment or replace it with another qualified prospect. Our goal is to keep your sales team's calendar full with real opportunities.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            FAQ
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get answers to common questions about our lead generation and appointment setting services.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-foreground hover:text-accent hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
