"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { CartItem } from "@/app/page"
import { useToast } from "@/hooks/use-toast"

interface ProductsSectionProps {
  cart: CartItem[]
  setCart: (cart: CartItem[]) => void
  openCart: () => void
}

export function ProductsSection({ cart, setCart, openCart }: ProductsSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [showOrderPopup, setShowOrderPopup] = useState(false)
  const [lastAddedItem, setLastAddedItem] = useState<CartItem | null>(null)
  const { toast } = useToast()

  const products = [
    {
      id: "dry-work",
      name: "DRY WORK",
      emoji: "🛠️",
      priceFrom: "6,66",
      image: "/cannabis-dry-work-flower.jpg",
      prenotazione: [
        { quantity: "50 g", price: "220 €", pricePerG: "4,40 €/g" },
        { quantity: "100 g", price: "400 €", pricePerG: "4,00 €/g" },
        { quantity: "500 g", price: "1.750 €", pricePerG: "3,50 €/g" },
        { quantity: "1 kg", price: "3.250 €", pricePerG: "3,25 €/g" },
      ],
      immediato: [
        { quantity: "3 g", price: "20 €", pricePerG: "6,66 €/g" },
        { quantity: "4 g", price: "25 €", pricePerG: "6,25 €/g" },
        { quantity: "5 g", price: "30 €", pricePerG: "6,00 €/g" },
        { quantity: "10 g", price: "50 €", pricePerG: "5,00 €/g" },
        { quantity: "20 g", price: "90 €", pricePerG: "4,50 €/g" },
      ],
    },
  ]

  const addToCart = (product: (typeof products)[0], option: any, type: "prenotazione" | "immediato") => {
    const newItem: CartItem = {
      productId: product.id,
      productName: product.name,
      quantity: option.quantity,
      price: option.price,
      pricePerG: option.pricePerG,
      type,
    }
    setCart([...cart, newItem])
    setLastAddedItem(newItem)
    setShowOrderPopup(true)
  }

  const removeFromCart = (product: (typeof products)[0], option: any, type: "prenotazione" | "immediato") => {
    const index = cart.findIndex(
      (item) => item.productId === product.id && item.quantity === option.quantity && item.type === type,
    )
    if (index !== -1) {
      const newCart = [...cart]
      newCart.splice(index, 1)
      setCart(newCart)
      toast({
        title: "Rimosso dal carrello",
        description: `${product.name} - ${option.quantity}`,
      })
    }
  }

  const getItemCount = (productId: string, quantity: string, type: "prenotazione" | "immediato") => {
    return cart.filter((item) => item.productId === productId && item.quantity === quantity && item.type === type)
      .length
  }

  const getTelegramOrderUrl = () => {
    if (!lastAddedItem) return "https://t.me/amministrazionegreenpoint"

    const productName = lastAddedItem.productName.toLowerCase().replace(/\s+/g, "%20")
    const quantity = lastAddedItem.quantity.toLowerCase().replace(/\s+g/g, "g").replace(/\s+/g, "%20")
    const price = lastAddedItem.price.toLowerCase().replace(/\s+/g, "%20")

    const message = `Ciao%20Green%20vorrei%20ordinare%20${productName}%20${quantity}%20${price}`
    return `https://t.me/amministrazionegreenpoint?text=${message}`
  }

  const handleGoToCart = () => {
    if (cart.length === 0) {
      toast({
        title: "Carrello vuoto",
        description: "Aggiungi dei prodotti al carrello prima di procedere",
        variant: "destructive",
      })
    } else {
      setSelectedProduct(null)
      setTimeout(() => {
        openCart()
      }, 100)
    }
  }

  return (
    <section className="min-h-screen px-6 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Prodotti</h2>
          <p className="text-xl text-muted-foreground">⚠️ tutti i prodotti contengono thc</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden"
              onClick={() => setSelectedProduct(product.id)}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4 space-y-2">
                <h3 className="text-xl font-bold">
                  {product.name} {product.emoji}
                </h3>
                <p className="text-muted-foreground">
                  A partire da <span className="text-primary font-bold">{product.priceFrom}€ al grammo</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {products.map((product) => (
          <Dialog
            key={product.id}
            open={selectedProduct === product.id}
            onOpenChange={(open) => !open && setSelectedProduct(null)}
          >
            <DialogContent className="max-w-4xl max-h-[90vh] p-0">
              <div className="sticky top-0 bg-background z-10 p-6 pb-0 border-b">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute right-6 top-6 p-2 rounded-full hover:bg-muted transition-colors"
                  aria-label="Chiudi"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <DialogHeader>
                  <DialogTitle className="text-3xl">
                    {product.name} {product.emoji}
                  </DialogTitle>
                </DialogHeader>
              </div>

              <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6 pt-4">
                <div className="space-y-6">
                  <div className="aspect-video w-full overflow-hidden rounded-lg bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-primary">
                      ⏳ Acquistabile il giorno stesso dell'ordine
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      {product.immediato.map((option, idx) => {
                        const count = getItemCount(product.id, option.quantity, "immediato")
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                          >
                            <div className="flex flex-col flex-1">
                              <span className="font-medium">{option.quantity}</span>
                              <span className="text-primary font-bold">
                                {option.price}{" "}
                                <span className="text-sm text-muted-foreground">({option.pricePerG})</span>
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => removeFromCart(product, option, "immediato")}
                                className="p-2 rounded-full hover:bg-red-100 transition-colors group disabled:opacity-30 disabled:cursor-not-allowed"
                                disabled={count === 0}
                                title="Rimuovi dal carrello"
                              >
                                <svg
                                  className="w-4 h-4 text-muted-foreground group-hover:text-red-600 transition-colors"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                                </svg>
                              </button>
                              {count > 0 && (
                                <span className="min-w-[2rem] text-center font-semibold text-primary">{count}</span>
                              )}
                              <button
                                onClick={() => addToCart(product, option, "immediato")}
                                className="p-2 rounded-full hover:bg-primary/10 transition-colors group"
                                title="Aggiungi al carrello"
                              >
                                <svg
                                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleGoToCart}>
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      Vai al Carrello
                    </Button>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-primary">
                      📅 Prenotazione entro le 19 del giorno prima
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                      {product.prenotazione.map((option, idx) => {
                        const count = getItemCount(product.id, option.quantity, "prenotazione")
                        return (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                          >
                            <div className="flex flex-col flex-1">
                              <span className="font-medium">{option.quantity}</span>
                              <span className="text-primary font-bold">
                                {option.price}{" "}
                                <span className="text-sm text-muted-foreground">({option.pricePerG})</span>
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => removeFromCart(product, option, "prenotazione")}
                                className="p-2 rounded-full hover:bg-red-100 transition-colors group disabled:opacity-30 disabled:cursor-not-allowed"
                                disabled={count === 0}
                                title="Rimuovi dal carrello"
                              >
                                <svg
                                  className="w-4 h-4 text-muted-foreground group-hover:text-red-600 transition-colors"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                                </svg>
                              </button>
                              {count > 0 && (
                                <span className="min-w-[2rem] text-center font-semibold text-primary">{count}</span>
                              )}
                              <button
                                onClick={() => addToCart(product, option, "prenotazione")}
                                className="p-2 rounded-full hover:bg-primary/10 transition-colors group"
                                title="Aggiungi al carrello"
                              >
                                <svg
                                  className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleGoToCart}>
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      Vai al Carrello
                    </Button>
                  </div>

                  <div className="bg-primary/10 p-4 rounded-lg">
                    <h4 className="text-lg font-semibold mb-3">📍 Ritiro 3-20g disponibile a:</h4>
                    <ul className="space-y-2 ml-4">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Travedona Monate</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>Besozzo</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>

      <Dialog open={showOrderPopup} onOpenChange={setShowOrderPopup}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">Prodotto Aggiunto al Carrello</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 py-4">
            <Button variant="outline" size="lg" onClick={() => setShowOrderPopup(false)} className="w-full">
              Continua ad Ordinare
            </Button>
            <Button
              size="lg"
              className="w-full bg-[#0088cc] hover:bg-[#006699]"
              onClick={() => {
                setShowOrderPopup(false)
                window.open(getTelegramOrderUrl(), "_blank")
              }}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.248-.024c-.106.024-1.793 1.14-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.122.098.155.23.171.324.016.094.036.308.02.475z" />
              </svg>
              Acquista Ora
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
