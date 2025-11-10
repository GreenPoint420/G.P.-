"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { InfoBanner } from "@/components/info-banner"
import { CTASection } from "@/components/cta-section"
import { ProductsSection } from "@/components/products-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { PasswordProtection } from "@/components/password-protection"

export interface CartItem {
  productId: string
  productName: string
  quantity: string
  price: string
  pricePerG: string
  type: "prenotazione" | "immediato"
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<"home" | "products" | "about" | "contact">("home")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <PasswordProtection>
      <div className="min-h-screen">
        <Header
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          cart={cart}
          setCart={setCart}
          isCartOpen={isCartOpen}
          setIsCartOpen={setIsCartOpen}
        />

        <main>
          {activeSection === "home" && (
            <>
              <HeroSection onNavigate={setActiveSection} />
              <FeaturesSection />
              <InfoBanner />
              <CTASection onNavigate={setActiveSection} />
            </>
          )}
          {activeSection === "products" && (
            <ProductsSection cart={cart} setCart={setCart} openCart={() => setIsCartOpen(true)} />
          )}
          {activeSection === "about" && <AboutSection />}
          {activeSection === "contact" && <ContactSection />}
        </main>
      </div>
    </PasswordProtection>
  )
}
