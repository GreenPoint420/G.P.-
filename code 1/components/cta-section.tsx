"use client"

import { Button } from "@/components/ui/button"

interface CTASectionProps {
  onNavigate: (section: "products" | "contact") => void
}

export function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Pronto a Scoprire la Qualità Green Point?</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Visita il nostro negozio a Varese o contattaci per maggiori informazioni sui nostri prodotti
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="text-lg px-8 py-6" onClick={() => onNavigate("products")}>
            Esplora i Prodotti
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 bg-transparent"
            onClick={() => onNavigate("contact")}
          >
            Contattaci
          </Button>
        </div>
      </div>
    </section>
  )
}
