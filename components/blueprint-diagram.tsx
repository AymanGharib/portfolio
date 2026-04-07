"use client"

import { m } from "framer-motion"
import Image from "next/image"

interface BlueprintDiagramProps {
  src: string
  alt: string
  title: string
  classification?: string
}

export function BlueprintDiagram({
  src,
  alt,
  title,
  classification = "DECLASSIFIED",
}: BlueprintDiagramProps) {
  return (
    <m.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative bg-card border border-border p-4 md:p-6"
    >
      {/* Blueprint grid background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "linear-gradient(rgba(201, 169, 110, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 169, 110, 0.1) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Corner registration marks */}
      <div className="absolute top-2 left-2 w-4 h-4">
        <div className="absolute top-0 left-1/2 w-px h-full bg-border -translate-x-1/2" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 border border-border rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute top-2 right-2 w-4 h-4">
        <div className="absolute top-0 left-1/2 w-px h-full bg-border -translate-x-1/2" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 border border-border rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute bottom-2 left-2 w-4 h-4">
        <div className="absolute top-0 left-1/2 w-px h-full bg-border -translate-x-1/2" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 border border-border rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute bottom-2 right-2 w-4 h-4">
        <div className="absolute top-0 left-1/2 w-px h-full bg-border -translate-x-1/2" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 border border-border rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Classification stamp */}
      <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
        <div className="relative">
          <div className="px-3 py-1 border-2 border-accent text-accent font-mono text-xs tracking-widest uppercase rotate-[-8deg] bg-background/80">
            {classification}
          </div>
        </div>
      </div>

      {/* Title bar */}
      <div className="relative z-10 mb-4 pb-2 border-b border-dashed border-border">
        <span className="font-mono text-xs tracking-wider uppercase opacity-70">
          {title}
        </span>
      </div>

      {/* Diagram image */}
      <div className="relative z-10 bg-background/50 p-2">
        <Image
          src={src}
          alt={alt}
          width={800}
          height={500}
          className="w-full h-auto"
          loading="lazy"
        />
      </div>

      {/* Scale indicator */}
      <div className="relative z-10 mt-4 flex items-center justify-between text-xs font-mono opacity-50">
        <span>REV. 1.0</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-px bg-foreground" />
          <span>SCALE: NTS</span>
        </div>
      </div>
    </m.div>
  )
}
