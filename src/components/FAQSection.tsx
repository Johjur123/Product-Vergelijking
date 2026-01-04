import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQ } from '../types/database';

interface FAQSectionProps {
  faqs: FAQ[];
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (faqs.length === 0) return null;

  const toggleFaq = (id: string) => {
    setOpenId(current => current === id ? null : id);
  };

  return (
    <section id="faq" className="py-12 sm:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2" data-testid="text-faq-title">
          Domande frequenti
        </h2>
        <p className="text-muted-foreground mb-8">
          Risposte alle domande più comuni sulla protezione solare.
        </p>

        <div className="space-y-2">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            
            return (
              <div
                key={faq.id}
                className="border border-border rounded-md overflow-hidden"
                data-testid={`accordion-faq-${faq.id}`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                  data-testid={`button-faq-${faq.id}`}
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-foreground pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                {isOpen && (
                  <div 
                    className="px-4 pb-4"
                    data-testid={`content-faq-${faq.id}`}
                  >
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
