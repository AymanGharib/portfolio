"use client"

import { m } from "framer-motion"
import { CertBadge } from "./cert-badge"
import { CompassRose } from "./compass-rose"

const certifications = [
  {
    name: "AWS Certified Solutions Architect",
    code: "SAA-C03",
    provider: "AWS" as const,
  },
  {
    name: "AWS Certified Cloud Practitioner",
    code: "CLF-C02",
    provider: "AWS" as const,
  },
  {
    name: "Azure Administrator Associate",
    code: "AZ-104",
    provider: "Microsoft" as const,
  },
  {
    name: "Azure Solutions Architect Expert",
    code: "AZ-305",
    provider: "Microsoft" as const,
    isNew: true,
  },
  {
    name: "Terraform Associate",
    code: "002",
    provider: "HashiCorp" as const,
  },
  {
    name: "GitHub Advanced Security",
    code: "GHAS",
    provider: "GitHub" as const,
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32 noise-overlay">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">§ 004 — CREDENTIALS</div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide">
            Certifications
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed max-w-2xl">
            Professional credentials and merit badges earned through rigorous examination 
            and demonstrated expertise.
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

        {/* Certification grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {certifications.map((cert, index) => (
            <CertBadge key={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  )
}
