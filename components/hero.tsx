"use client"

import { m, useScroll, useTransform } from "framer-motion"
import { CompassRose } from "./compass-rose"
import { ArrowDown, Mail } from "lucide-react"

export function Hero() {
  const { scrollY } = useScroll()
  // Rotate 1 full turn over 2000px of scroll
  const compassRotate = useTransform(scrollY, [0, 2000], [0, 360])

  const scrollToExperience = () => {
    document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden blueprint-grid noise-overlay"
    >
      {/* Animated grid background — CSS animation, GPU composited */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -inset-40 hero-grid-drift"
          style={{
            backgroundImage: "linear-gradient(rgba(201, 169, 110, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.05) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Large compass rose — fades in, then rotates with scroll */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ rotate: compassRotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <CompassRose size={600} className="text-foreground" />
      </m.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Coordinate label */}
        <m.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="coord-label mb-8"
        >
          37.7°N, 5.8°W — Tanger, Morocco
        </m.div>

        {/* Main heading */}
        <m.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-wider mb-6"
        >
          AYMAN GHARIB
        </m.h1>

        {/* Subheading as field note */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative inline-block mb-8"
        >
          <div className="font-mono text-sm md:text-base tracking-widest uppercase text-accent">
            DevOps · Cloud · AI Agentic Engineer
          </div>
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-2 border border-accent rotate-45" />
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-2 h-2 border border-accent rotate-45" />
        </m.div>

        {/* Description */}
        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-sans text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12 text-muted-foreground"
        >
          AWS · Azure · Terraform · GitHub certified engineer building AI agents with Claude SDK and MCP, deploying cloud-native microservices, and engineering scalable infrastructure across AWS, Azure, and GCP.
        </m.p>

        {/* CTA Buttons */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToExperience}
            className="group flex items-center gap-2 px-6 py-3 bg-foreground text-background font-mono text-sm tracking-wider uppercase hover:bg-accent transition-colors"
          >
            View Field Log
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
          <button
            onClick={scrollToContact}
            className="group flex items-center gap-2 px-6 py-3 border border-foreground font-mono text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-colors"
          >
            Contact the Engineer
            <Mail className="w-4 h-4" />
          </button>
        </m.div>
      </div>

      {/* Decorative corner marks */}
      <div className="absolute top-8 left-8 w-12 h-12 border-l border-t border-border opacity-30" />
      <div className="absolute top-8 right-8 w-12 h-12 border-r border-t border-border opacity-30" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-l border-b border-border opacity-30" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-border opacity-30" />

      {/* Scroll indicator */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <m.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs tracking-wider uppercase opacity-50">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-foreground/50 to-transparent" />
        </m.div>
      </m.div>
    </section>
  )
}
