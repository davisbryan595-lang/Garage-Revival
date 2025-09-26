"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"

export function GallerySection() {
  const items = [
    {
      title: "Pegboard Tool Wall",
      tag: "After",
      alt: "Neatly arranged wrenches on a perforated pegboard in a clean workshop wall.",
      src: "https://images.pexels.com/photos/14637833/pexels-photo-14637833.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Workbench – Before",
      tag: "Before",
      alt: "Cluttered workbench covered in tools and gear in a messy garage.",
      src: "https://images.pexels.com/photos/115558/pexels-photo-115558.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Clean Garage Bay",
      tag: "After",
      alt: "Mechanic inspecting a car in a tidy, well‑equipped garage bay.",
      src: "https://images.pexels.com/photos/8985462/pexels-photo-8985462.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Family Garage Project",
      tag: "After",
      alt: "Father and son working together on a motorcycle in an organized garage.",
      src: "https://images.pexels.com/photos/8550649/pexels-photo-8550649.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Vintage Tools – Before",
      tag: "Before",
      alt: "Assorted vintage tools hanging on a rustic workshop wall.",
      src: "https://images.pexels.com/photos/16243261/pexels-photo-16243261.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Bike Storage Display",
      tag: "After",
      alt: "Classic bicycle showcased indoors against a clean backdrop.",
      src: "https://images.pexels.com/photos/1835898/pexels-photo-1835898.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Polished Floor Setup",
      tag: "After",
      alt: "Minimalist room with a modern motorbike on a polished floor.",
      src: "https://images.pexels.com/photos/20313909/pexels-photo-20313909.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Tool Chest & Power Tools",
      tag: "After",
      alt: "Electric screwdriver and hand tools organized near a tool chest.",
      src: "https://images.pexels.com/photos/4792494/pexels-photo-4792494.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Wrenches Lined Up",
      tag: "After",
      alt: "Wrenches and hand tools neatly arranged on a workshop wall.",
      src: "https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
    {
      title: "Organized Tools Wall",
      tag: "After",
      alt: "Hammers, scissors, and tools hanging in order on a workshop wall.",
      src: "https://images.pexels.com/photos/7484795/pexels-photo-7484795.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=2",
    },
  ]

  return (
    <section id="gallery" className="py-24 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">
            <span className="text-foreground">Transformation</span>
            <br />
            <span className="text-primary">gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real projects curated to inspire your garage upgrade. Explore organized tool walls, polished floors, and smart storage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Card key={idx} className="bg-card/50 border-border/50 backdrop-blur-sm overflow-hidden p-0 group">
              <div className="relative">
                <AspectRatio ratio={16 / 9}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 3}
                  />
                </AspectRatio>
                <div className="absolute left-4 top-4 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {item.tag}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-foreground font-semibold">{item.title}</p>
                  <Camera className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-primary/30">
            <a href="#contact">Book a walkthrough</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
