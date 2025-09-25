import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Ogden, UT",
      rating: 5,
      text: "Garage Revival completely transformed our chaotic garage into an organized, functional space. We can finally park both cars inside! The team was professional, efficient, and exceeded our expectations.",
      service: "Complete Organization",
    },
    {
      name: "Mike Chen",
      location: "Salt Lake City, UT",
      rating: 5,
      text: "I was amazed at how much space we gained after their organization system installation. Everything has a place now, and the custom shelving looks fantastic. Highly recommend!",
      service: "Storage Solutions",
    },
    {
      name: "Jennifer Martinez",
      location: "Provo, UT",
      rating: 5,
      text: "The deep cleaning service was incredible. They removed stains I thought were permanent and made our garage look brand new. The maintenance plan keeps everything perfect.",
      service: "Deep Cleaning & Maintenance",
    },
  ]

  return (
    <section id="testimonials" className="py-24 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            <span className="text-foreground">What our clients</span>
            <br />
            <span className="text-primary">are saying</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Don't just take our word for it. Here's what Utah families are saying about their garage transformation
            experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 bg-card/50 border-border/50 backdrop-blur-sm relative">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />

              <div className="space-y-6">
                {/* Rating */}
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-muted-foreground leading-relaxed italic">"{testimonial.text}"</p>

                {/* Service badge */}
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {testimonial.service}
                </div>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 space-y-4">
          <p className="text-lg text-muted-foreground">Ready to join our satisfied customers?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="text-sm text-muted-foreground">⭐ 4.9/5 average rating from 200+ reviews</div>
            <div className="text-sm text-muted-foreground">🏆 Top-rated garage organization service in Utah</div>
          </div>
        </div>
      </div>
    </section>
  )
}
