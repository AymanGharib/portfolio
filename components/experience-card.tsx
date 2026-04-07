"use client"

import { m } from "framer-motion"
import { BlueprintDiagram } from "./blueprint-diagram"

interface ExperienceCardProps {
  expeditionNumber: string
  dateRange: string
  company: string
  role: string
  location?: string
  bullets: string[]
  diagram?: {
    src: string
    alt: string
    title: string
    classification: string
  }
}

export function ExperienceCard({
  expeditionNumber,
  dateRange,
  company,
  role,
  location,
  bullets,
  diagram,
}: ExperienceCardProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />
      
      {/* Timeline dot */}
      <div className="absolute left-0 md:left-8 top-8 w-3 h-3 -translate-x-1/2 bg-accent border-2 border-background rotate-45" />

      <div className="ml-6 md:ml-20 pb-12">
        {/* Header */}
        <div className="bg-card border border-border p-6 relative noise-overlay">
          {/* Expedition number */}
          <div className="absolute -top-3 left-4 px-2 bg-background font-mono text-xs tracking-widest text-accent">
            {expeditionNumber}
          </div>

          {/* Date range as coordinates */}
          <div className="font-mono text-xs tracking-wider opacity-60 mb-2">
            {dateRange} {location && `— ${location}`}
          </div>

          {/* Company as mission title */}
          <h3 className="font-serif text-2xl md:text-3xl tracking-wide mb-1">
            {company}
          </h3>

          {/* Role */}
          <div className="font-mono text-sm tracking-wider text-accent uppercase mb-6">
            {role}
          </div>

          {/* Bullets as journal notes */}
          <ul className="space-y-3">
            {bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                <span className="text-accent mt-1.5">—</span>
                <span className="font-sans leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Decorative corner marks */}
          <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-border opacity-30" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-border opacity-30" />
        </div>

        {/* Diagram if present */}
        {diagram && (
          <div className="mt-6">
            <BlueprintDiagram
              src={diagram.src}
              alt={diagram.alt}
              title={diagram.title}
              classification={diagram.classification}
            />
          </div>
        )}
      </div>
    </m.div>
  )
}
