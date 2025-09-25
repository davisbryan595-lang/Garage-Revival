"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"

export function PricingSection() {
  const plans = [
    {
      name: "Essential Clean",
      price: "$249",
      blurb: "Starting at",
      description: "Deep clean with basic organization to refresh your space.",
      popular: false,
      features: [
        "Floor sweep & mop",
        "Surface wipe-down",
        "Cobweb & dust removal",
        "Light stain treatment",
        "Bag & bin sorting",
      ],
    },
    {
      name: "Organize & Optimize",
      price: "$649",
      blurb: "Most Popular",
      description: "Smart layout, storage systems, and deep clean for daily use.",
      popular: true,
      features: [
        "All Essential Clean",
        "Custom layout planning",
        "Shelving & hooks install",
        "Labeled bin system",
        "Vertical space optimization",
      ],
    },
    {
      name: "Full Transformation",
      price: "$1,299",
      blurb: "Starting at",
      description: "Complete overhaul with premium organization solutions.",
      popular: false,
      features: [
        "All Organize & Optimize",
        "Workbench setup",
        "Overhead storage install",
        "Tool wall system",
        "Bulk item zones",
      ],
    },
  ]

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            <span className="text-foreground">Transparent</span>
            <br />
            <span className="text-primary">pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Every garage is unique. These packages are common starting points—final quotes depend on size and scope.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={
                plan.popular
                  ? "relative border-primary/50 bg-card/70 backdrop-blur-sm"
                  : "bg-card border-border"
              }
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-xs font-medium text-primary shadow-sm">
                  <Sparkles className="mr-1 h-3.5 w-3.5" /> {plan.blurb}
                </div>
              )}
              {!plan.popular && (
                <div className="sr-only">{plan.blurb}</div>
              )}

              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-foreground">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">One-time project</div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{plan.description}</p>
                <ul className="space-y-3">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 text-primary" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <a href="#contact">Request custom quote</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Materials and specialty installations priced separately. We provide detailed estimates after a quick on-site assessment.
        </p>
      </div>
    </section>
  )
}
