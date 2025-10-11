import { Header } from "./Header"
import { Hero } from "./Hero"
import { Features } from "./Features"
import { Testimonials } from "./Testimonials"
import { Pricing } from "./Pricing"
import { About } from "./About"
import { Contact } from "./Contact"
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
        <div id="about">
          <About />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}