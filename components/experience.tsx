"use client"

import { m } from "framer-motion"
import { ExperienceCard } from "./experience-card"
import { CompassRose } from "./compass-rose"

const experiences = [
  {
    expeditionNumber: "EXP-001",
    dateRange: "Jul 2025 — Sep 2025",
    company: "COMPASLYTICS",
    role: "Cloud/DevOps Engineer Intern",
    location: "Remote",
    bullets: [
      "Deployed AI/ML pipelines on AWS using Terraform and CloudFormation",
      "Built event-driven workflows: S3, Lambda, ECS, Vector DB for data ingestion, analysis, visualization",
      "Delivered 3 production-ready pipelines: Data Upload, LangChain-based Analysis, Real-Time Dashboard",
      "Automated infra provisioning, enforced CI/CD best practices",
      "Delivered robust MVP architecture reducing time-to-market for a pre-seed startup",
    ],
    diagram: {
      src: "/diagrams/dsa-agent-mvp.jpeg",
      alt: "DSA Agent MVP Architecture - Data Upload, Analysis, and Dashboard Pipelines",
      title: "DSA AGENT MVP ARCHITECTURE — DATA UPLOAD, ANALYSIS & DASHBOARD PIPELINES",
      classification: "DECLASSIFIED — COMPASLYTICS MVP v1.0",
    },
  },
  {
    expeditionNumber: "EXP-002",
    dateRange: "Feb 2026 — Present",
    company: "NEOTECH",
    role: "DevOps Engineer",
    location: "Project: CSVR",
    bullets: [
      "Architected CSVR: a multi-agent security remediation platform with event-driven microservices over RabbitMQ",
      "Built a hybrid AI Remediator Agent — deterministic rules for simple CVEs, LLM + MCP tools for complex cases — auto-generates PRs with fixes",
      "Integrated MCP tools (GitHub, CVE DB, Docker, Azure DevOps) for agent-driven vulnerability research and validation",
      "Implemented KEDA-powered auto-scaling for validator workloads and PostgreSQL-backed state tracking of security findings",
      "Delivered Scanner → Enricher → Remediator → Validator pipeline with real-time Security Dashboard and REST API",
    ],
    diagram: {
      src: "/diagrams/csvr-architecture.png",
      alt: "CSVR Architecture - Message-driven microservices with RabbitMQ",
      title: "CSVR SYSTEM DESIGN — MESSAGE-DRIVEN SECURITY REMEDIATION",
      classification: "NEOTECH — CSVR SYSTEM DESIGN",
    },
  },
  {
    expeditionNumber: "EXP-003",
    dateRange: "Jul 2024 — Sep 2024",
    company: "IMMO",
    role: "DevOps Engineer Intern",
    location: "Morocco",
    bullets: [
      "Containerized applications with Docker on AWS EC2",
      "Configured Auto Scaling Groups and Route 53 for high availability",
      "Applied IAM policies and VPC Security Groups for AWS security",
      "Automated deployment workflows for consistent releases",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 noise-overlay">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">
            § 002 — FIELD LOG
          </div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide">
            Experience
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed max-w-2xl">
            A chronicle of expeditions through cloud infrastructure, DevOps automation, 
            and AI/ML pipeline engineering.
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

        {/* Timeline */}
        <div className="relative">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  )
}
