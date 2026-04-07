"use client"

import { useState } from "react"
import { m, AnimatePresence } from "framer-motion"
import { ChevronDown, Github } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  stack: string[]
  tags: string[]
  status: "MISSION COMPLETE" | "ACTIVE"
  link?: string
}

export function ProjectCard({
  title,
  description,
  stack,
  tags,
  status,
  link,
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <m.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative group"
    >
      <div className="bg-card border border-border p-6 relative overflow-hidden noise-overlay h-full">
        {/* Wax seal */}
        <div className="absolute top-4 right-4 w-12 h-12">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#c0392b] via-[#922b21] to-[#7b241c] flex items-center justify-center shadow-lg">
            <div className="w-8 h-8 rounded-full border border-[#e74c3c]/30 flex items-center justify-center">
              <span className="font-serif text-xs text-white/80 font-bold">AG</span>
            </div>
          </div>
        </div>

        {/* Status stamp */}
        <div className="absolute bottom-4 right-4">
          <div
            className={`px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase border ${
              status === "ACTIVE"
                ? "border-accent text-accent"
                : "border-muted-foreground/50 text-muted-foreground"
            } rotate-[-5deg]`}
          >
            {status}
          </div>
        </div>

        {/* Content */}
        <div className="pr-16">
          <h3 className="font-serif text-xl md:text-2xl tracking-wide mb-3">
            {title}
          </h3>

          {/* Stack */}
          <div className="font-mono text-xs text-muted-foreground mb-4">
            {stack.join(" · ")}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-muted text-muted-foreground font-mono text-xs tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions row */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-accent hover:underline"
            >
              Mission Details
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                Repo
              </a>
            )}
          </div>

          {/* Expanded description */}
          <AnimatePresence>
            {isExpanded && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="mt-4 pt-4 border-t border-dashed border-border text-muted-foreground font-sans leading-relaxed">
                  {description}
                </p>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {/* Decorative corner marks */}
        <div className="absolute top-0 left-0 w-6 h-6 border-l border-t border-border opacity-50" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-l border-b border-border opacity-50" />
      </div>
    </m.div>
  )
}
