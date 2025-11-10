"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { CartItem } from "@/app/page"

interface HeaderProps {
  activeSection: string
  onSectionChange: (section: "home" | "products" | "about" | "contact") => void
  cart: CartItem[]
  setCart: (cart: CartItem[]) => void
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
}

export function Header({ activeSection, onSectionChange, cart, setCart, isCartOpen, setIsCartOpen }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (section: "home" | "products" | "about" | "contact") => {
    onSectionChange(section)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const cartTotal = cart.reduce((sum, item) => {
    const price = Number.parseFloat(item.price.replace(/[^\d,]/g, "").replace(",", "."))
    return sum + price
  }, 0)

  return (
    <>
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
            <span className="text-2xl font-bold text-primary">
              Green<span className="text-accent">Point</span>
            </span>
          </button>

          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(true)} className="relative">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Button>

            <Button variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} className="relative z-50">
              {menuOpen ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 animate-fade-in" onClick={() => setMenuOpen(false)} />
      )}

      {/* Side Menu */}
      <aside
        className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-primary to-primary/90 shadow-2xl z-40 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="pt-24 px-8">
          <ul className="space-y-6">
            {["home", "products", "about", "contact"].map((section) => (
              <li key={section}>
                <button
                  onClick={() => handleNavClick(section as any)}
                  className={`w-full text-left text-xl font-semibold text-white py-3 px-6 rounded-xl transition-all hover:bg-white/20 hover:translate-x-2 ${
                    activeSection === section ? "bg-white/20" : ""
                  }`}
                >
                  {section === "home" && "Home"}
                  {section === "products" && "Prodotti"}
                  {section === "about" && "Chi Siamo"}
                  {section === "contact" && "Contatti"}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Dialog Cart */}
      <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Carrello</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">Il carrello è vuoto</p>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((item, index) => (
                    <div key={index} className="flex justify-between items-start p-4 bg-muted/50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-bold">{item.productName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} - {item.pricePerG}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-primary">{item.price}</span>
                        <Button variant="ghost" size="icon" onClick={() => removeFromCart(index)} className="h-8 w-8">
                          <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold">Totale</span>
                    <span className="text-2xl font-bold text-primary">
                      {cartTotal.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                    </span>
                  </div>

                  <Button
                    className="w-full bg-[#0088cc] hover:bg-[#0066cc]"
                    onClick={() => {
                      const message = cart
                        .map(
                          (item) =>
                            `${item.productName} - ${item.quantity} (${item.type === "prenotazione" ? "Prenotazione" : "Ordine immediato"}) - ${item.price}`,
                        )
                        .join("\n")
                      const total = `\n\nTotale: ${cartTotal.toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`
                      window.open(
                        `https://t.me/AmministrazioneGreenPoint?text=${encodeURIComponent("Vorrei ordinare:\n\n" + message + total)}`,
                        "_blank",
                      )
                    }}
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.248-.024c-.106.024-1.793 1.14-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.442-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.122.098.155.23.171.324.016.094.036.308.02.475z" />
                    </svg>
                    Completa Ordine su Telegram
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
