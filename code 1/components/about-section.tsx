"use client"

import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      ),
      title: "Qualità",
      description: "Selezioniamo con cura ogni prodotto per garantirti la massima qualità",
    },
    {
      icon: (
        <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </svg>
      ),
      title: "Trasparenza",
      description: "Prodotti certificati con analisi di laboratorio disponibili",
    },
    {
      icon: (
        <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 12h.01" />
          <path d="M15 12h.01" />
          <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
          <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />
        </svg>
      ),
      title: "Legalità",
      description: "Totale conformità alle normative italiane, THC < 0,6%",
    },
  ]

  return (
    <section className="min-h-screen px-6 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Chi Siamo</h2>
        </div>

        <div className="prose prose-lg max-w-none space-y-6 text-center">
          <p className="text-xl text-muted-foreground">
            Green Point è nato dalla passione per la cannabis legale di qualità e dalla volontà di offrire un'esperienza
            d'acquisto sicura e trasparente.
          </p>
          <p className="text-lg text-muted-foreground">
            Selezioniamo con cura ogni prodotto, garantendo la conformità alle normative italiane. THC &lt; 0,6%,
            prodotti certificati.
          </p>
          <p className="text-lg text-muted-foreground">
            Il nostro team è sempre a disposizione per consigliarti il prodotto più adatto alle tue esigenze.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center hover:shadow-lg transition-all">
              <CardContent className="pt-6 space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
