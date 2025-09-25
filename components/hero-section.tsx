import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('/abstract-garage-organization-pattern.jpg')] opacity-5 bg-cover bg-center" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm text-primary">
            <Sparkles className="w-4 h-4" />
            <span>Professional Garage Transformation</span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight">
            <span className="text-foreground">Reclaim your space,</span>
            <br />
            <span className="text-primary">restore your garage</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Transform your cluttered garage into a functional, organized space that works for your lifestyle.
            Professional cleaning and organizing services across Weber County to Utah County.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold group"
            >
              <a href="#contact" className="flex items-center space-x-2">
                <span>Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/30 text-foreground hover:bg-primary/10 px-8 py-6 text-lg font-semibold bg-transparent"
            >
              <a href="#services">Our Services</a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-muted-foreground">Garages Transformed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">5★</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-muted-foreground">Satisfaction Guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
