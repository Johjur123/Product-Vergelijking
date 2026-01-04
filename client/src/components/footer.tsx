import { User, Calendar, Mail, Shield } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold text-foreground mb-3" data-testid="text-footer-about">
              SolarGuide
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Confronto indipendente delle migliori creme solari, 
              basato su dati verificati e trasparenza totale.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Informazioni</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Team editoriale SolarGuide</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Ultimo aggiornamento: gennaio 2026</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Contatti</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="mailto:info@solarguide.it" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-contact-email"
                >
                  <Mail className="h-4 w-4" />
                  <span>info@solarguide.it</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Legale</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-privacy"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-terms"
                >
                  Termini di utilizzo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              © {currentYear} SolarGuide. Tutti i diritti riservati.
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5" />
              <span>Informazioni solo a scopo informativo</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
