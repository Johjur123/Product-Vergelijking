import { Card } from "@/components/ui/card";
import { Database, Scale, AlertCircle, Coins } from "lucide-react";

export function MethodologySection() {
  return (
    <section id="metodologia" className="py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2" data-testid="text-methodology-title">
          La nostra metodologia
        </h2>
        <p className="text-muted-foreground mb-8">
          Trasparenza totale su come selezioniamo e valutiamo i prodotti.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-md bg-primary/10">
                <Database className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Come raccogliamo i dati</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Analizziamo le schede tecniche dei produttori, le recensioni verificate 
                  e i test condotti da laboratori indipendenti. Aggiorniamo le informazioni 
                  periodicamente.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-md bg-primary/10">
                <Scale className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Come valutiamo</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Consideriamo protezione UV, texture, resistenza all'acqua, 
                  profilo ingredienti e rapporto qualità-prezzo. Ogni prodotto 
                  viene valutato con gli stessi criteri.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-md bg-amber-100 dark:bg-amber-900/30">
                <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">I nostri limiti</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Non siamo medici né dermatologi. Le nostre informazioni sono 
                  a scopo informativo e non sostituiscono il parere di un 
                  professionista sanitario.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-md bg-emerald-100 dark:bg-emerald-900/30">
                <Coins className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Come guadagniamo</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Riceviamo una commissione quando acquisti tramite i nostri link. 
                  Questo non influenza le nostre valutazioni e non modifica il 
                  prezzo per te.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
