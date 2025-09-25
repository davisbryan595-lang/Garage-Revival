import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wrench, Sparkles, Package, Car, Hammer, Shield, ArrowRight } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Sparkles,
      title: "Deep Cleaning",
      description:
        "Complete garage cleaning including floors, walls, and ceiling. Remove years of accumulated dirt and grime.",
      features: ["Pressure washing", "Stain removal", "Dust elimination", "Sanitization"],
    },
    {
      icon: Package,
      title: "Organization Systems",
      description: "Custom storage solutions and organization systems tailored to your specific needs and space.",
      features: ["Custom shelving", "Storage bins", "Tool organization", "Labeling systems"],
    },
    {
      icon: Car,
      title: "Space Optimization",
      description: "Maximize your garage space to fit vehicles, storage, and workspace efficiently.",
      features: ["Layout planning", "Traffic flow", "Multi-use areas", "Vertical storage"],
    },
    {
      icon: Hammer,
      title: "Installation Services",
      description: "Professional installation of storage systems, hooks, shelving, and organizational hardware.",
      features: ["Wall systems", "Overhead storage", "Workbenches", "Tool boards"],
    },
    {
      icon: Shield,
      title: "Maintenance Plans",
      description: "Ongoing maintenance services to keep your organized garage in perfect condition.",
      features: ["Quarterly check-ups", "Seasonal organization", "System updates", "Cleaning touch-ups"],
    },
    {
      icon: Wrench,
      title: "Custom Solutions",
      description: "Specialized services for unique garage needs including workshops, hobby spaces, and more.",
      features: ["Workshop setup", "Hobby organization", "Sports equipment", "Seasonal storage"],
    },
  ]

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            <span className="text-foreground">Complete garage</span>
            <br />
            <span className="text-primary">transformation services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From deep cleaning to custom organization systems, we provide everything needed to transform your garage
            into a functional, beautiful space.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-8 bg-card border-border hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="space-y-6">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg font-semibold group">
            <a href="#contact" className="flex items-center space-x-2">
              <span>Get Custom Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
