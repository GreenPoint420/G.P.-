"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onNavigate: (section: "products") => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center space-y-12">
        {/* Main heading */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold text-balance leading-tight">
            Benvenuto da <span className="text-primary">Green</span>
            <span className="text-accent">Point</span> Varese
          </h1>
        </div>

        {/* Description with spacing */}
        <div className="text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto space-y-6 leading-relaxed">
          <p className="text-balance">
            Qui trovi i nostri prodotti a base di thc, la migliore qualità ai migliori prezzi d'Italia.
          </p>

          <p className="text-balance">Scopri la nostra selezione di cannabis, hashish, estratti e penne al thc!</p>
        </div>

        {/* CTA Button */}
        <div className="pt-4">
          <Button
            size="lg"
            className="text-lg px-10 py-7 shadow-lg hover:shadow-xl transition-all hover:scale-105"
            onClick={() => onNavigate("products")}
          >
            Scopri i Prodotti
          </Button>
        </div>
      </div>
    </section>
  )
}
