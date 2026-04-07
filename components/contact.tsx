"use client"

import { useState, useEffect } from "react"
import { m } from "framer-motion"
import { CompassRose } from "./compass-rose"
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "aymangharib545@gmail.com",
    href: "mailto:aymangharib545@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+212 6 88 27 85 65",
    href: "tel:+212688278565",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tanger, Morocco",
    href: null,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Ayman Gharib",
    href: "https://www.linkedin.com/in/ayman-gharib-90ba232b2/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "AymanGharib",
    href: "https://github.com/AymanGharib",
  },
]

export function Contact() {
  const [coordinates, setCoordinates] = useState({ lat: "35.7595", lng: "5.8330" })
  const [isLocked, setIsLocked] = useState(false)

  useEffect(() => {
    if (isLocked) return

    const interval = setInterval(() => {
      setCoordinates({
        lat: (35.7 + Math.random() * 0.1).toFixed(4),
        lng: (5.8 + Math.random() * 0.05).toFixed(4),
      })
    }, 100)

    const lockTimeout = setTimeout(() => {
      setIsLocked(true)
      setCoordinates({ lat: "35.7595", lng: "5.8330" })
    }, 2000)

    return () => {
      clearInterval(interval)
      clearTimeout(lockTimeout)
    }
  }, [isLocked])

  return (
    <section id="contact" className="relative py-24 md:py-32 noise-overlay">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">§ 006 — SIGNAL</div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide">
            Contact
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed max-w-2xl">
            Establish communication through the following transmission channels.
          </p>
        </m.div>

        {/* Compass rose divider */}
        <m.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <CompassRose size={60} className="text-border" />
        </m.div>

        {/* Contact card styled as transmission form */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border p-8 relative"
        >
          {/* Coordinate display */}
          <div className="absolute top-4 right-4 font-mono text-xs tracking-wider">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isLocked ? "bg-green-500" : "bg-accent animate-pulse"}`} />
              <span className="text-muted-foreground">
                {isLocked ? "SIGNAL LOCKED" : "ACQUIRING..."}
              </span>
            </div>
            <div className="mt-1 text-right">
              <span className="text-accent">{coordinates.lat}°N</span>
              <span className="text-muted-foreground"> / </span>
              <span className="text-accent">{coordinates.lng}°W</span>
            </div>
          </div>

          {/* Title */}
          <div className="mb-8 pb-4 border-b border-dashed border-border">
            <h3 className="font-mono text-sm tracking-widest uppercase">
              Transmission Request Form
            </h3>
          </div>

          {/* Contact info grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {contactInfo.map((item, index) => (
              <m.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="p-2 bg-muted">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-mono text-xs tracking-wider uppercase text-muted-foreground mb-1">
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-sans ink-underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="font-sans">{item.value}</span>
                  )}
                </div>
              </m.div>
            ))}
          </div>

          {/* Send transmission button */}
          <a
            href="mailto:aymangharib545@gmail.com"
            className="group inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background font-mono text-sm tracking-wider uppercase hover:bg-accent transition-colors"
          >
            <Send className="w-4 h-4" />
            Send Transmission
          </a>

          {/* Decorative corner marks */}
          <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-border" />
          <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-border" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-border" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-border" />
        </m.div>
      </div>
    </section>
  )
}
