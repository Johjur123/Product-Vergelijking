import type { FAQItem } from "@shared/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQSectionProps {
  faqs: FAQItem[];
}

export function FAQSection({ faqs }: FAQSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2" data-testid="text-faq-title">
          Domande frequenti
        </h2>
        <p className="text-muted-foreground mb-8">
          Risposte alle domande più comuni sulla protezione solare.
        </p>

        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={faq.id}
              className="border rounded-md px-4"
              data-testid={`accordion-faq-${faq.id}`}
            >
              <AccordionTrigger className="text-left hover:no-underline py-4" data-testid={`button-faq-${faq.id}`}>
                <span className="font-medium text-foreground pr-4">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-4" data-testid={`content-faq-${faq.id}`}>
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
