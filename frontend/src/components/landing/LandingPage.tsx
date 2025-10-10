import { Header } from "./Header"
import { Hero } from "./Hero"
import { Features } from "./Features"
import { Testimonials } from "./Testimonials"
import { Pricing } from "./Pricing"
import { Footer } from "./Footer"

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <div id="features">
          <Features />
        </div>
        <Testimonials />
        <div id="pricing">
          <Pricing />
        </div>
      </main>
      <Footer />
    </div>
  )
}