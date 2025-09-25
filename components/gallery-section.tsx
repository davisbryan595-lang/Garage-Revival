"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"

export function GallerySection() {
  const items = [
    {
      title: "Ogden • Full Transformation",
      tag: "After",
      src: "https://images.pexels.com/photos/4489734/pexels-photo-4489734.jpeg", // clean organized garage
    },
    {
      title: "Salt Lake City • Organization System",
      tag: "Before",
      src: "https://images.pexels.com/photos/5691533/pexels-photo-5691533.jpeg", // messy garage before
    },
    {
      title: "Provo • Deep Clean",
      tag: "After",
      src: "https://images.pexels.com/photos/3822846/pexels-photo-3822846.jpeg", // spotless floor/clean setup
    },
    {
      title: "Layton • Space Optimization",
      tag: "Before",
      src: "https://images.pexels.com/photos/2449452/pexels-photo-2449452.jpeg", // cluttered garage
    },
    {
      title: "Lehi • Custom Shelving",
      tag: "After",
      src: "https://images.pexels.com/photos/4792491/pexels-photo-4792491.jpeg", // shelves/tools neatly arranged
    },
    {
      title: "Orem • Workbench Setup",
      tag: "After",
      src: "https://images.pexels.com/photos/8960460/pexels-photo-8960460.jpeg", // nice organized workspace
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
            Real projects from Utah families. See the difference a professional garage transformation makes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Card key={idx} className="bg-card/50 border-border/50 backdrop-blur-sm overflow-hidden p-0 group">
              <div className="relative">
                <AspectRatio ratio={16 / 9}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 2}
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
