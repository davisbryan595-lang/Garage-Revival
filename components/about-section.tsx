import { Card } from "@/components/ui/card"
import { CheckCircle, Users, Award, Clock } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Users,
      title: "Local Experts",
      description: "Utah-based team with deep community knowledge",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Hundreds of successful garage transformations",
    },
    {
      icon: Clock,
      title: "Efficient Service",
      description: "Quick turnaround without compromising quality",
    },
  ]

  return (
    <section id="about" className="py-24 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl font-bold text-balance">
                <span className="text-foreground">Transforming garages across</span>
                <br />
                <span className="text-primary">Weber to Utah County</span>
              </h2>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                At Garage Revival, we believe every garage has the potential to be more than just storage. Our mission
                is to help Utah families reclaim their spaces and create organized, functional environments that enhance
                their daily lives.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Professional Assessment</h3>
                  <p className="text-muted-foreground">We evaluate your space and create a custom organization plan</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Complete Transformation</h3>
                  <p className="text-muted-foreground">From deep cleaning to smart storage solutions</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Ongoing Support</h3>
                  <p className="text-muted-foreground">Tips and maintenance to keep your garage organized</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 bg-card/50 border-border/50 backdrop-blur-sm">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
