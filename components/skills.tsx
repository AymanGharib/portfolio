"use client"

import { m } from "framer-motion"
import { CompassRose } from "./compass-rose"

const skillCategories = [
  {
    label: "AI Agentic Engineering",
    items: ["Claude Agent SDK", "LangChain", "MCP Tools", "A2A Protocol", "LLM Integration", "Prompt Engineering"],
  },
  {
    label: "Cloud Platforms",
    items: ["AWS", "Azure", "GCP", "OCI"],
  },
  {
    label: "Infrastructure as Code",
    items: ["Terraform", "CloudFormation", "Ansible"],
  },
  {
    label: "Containers & Orchestration",
    items: ["Docker", "Kubernetes", "Helm", "Istio", "EKS", "KEDA"],
  },
  {
    label: "CI/CD & GitOps",
    items: ["Jenkins", "GitLab CI", "GitHub Actions", "ArgoCD"],
  },
  {
    label: "Observability",
    items: ["Prometheus", "Grafana", "Loki", "CloudWatch", "Kiali"],
  },
  {
    label: "Messaging & Events",
    items: ["RabbitMQ", "SNS", "SQS", "Event-Driven Design"],
  },
  {
    label: "Security & Networking",
    items: ["IAM", "VPC", "GitHub Advanced Security", "Istio mTLS"],
  },
  {
    label: "Programming",
    items: ["Python", "Bash", "PowerShell", "YAML", "SQL"],
  },
]

export function Skills() {
  return (
    <section className="relative py-24 md:py-32 bg-muted/30 noise-overlay">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">§ 005 — SKILLS ARSENAL</div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide">
            Technical Inventory
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed max-w-2xl">
            Equipment manifest documenting tools, technologies, and capabilities 
            acquired through fieldwork and expeditions.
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

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <m.div
              key={category.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border p-5 relative group"
            >
              {/* Crate label */}
              <div className="absolute -top-3 left-4 px-2 bg-background font-mono text-xs tracking-widest text-accent uppercase">
                CRATE {String(index + 1).padStart(2, "0")}
              </div>

              {/* Category name */}
              <h3 className="font-serif text-lg tracking-wide mb-4 pt-1">
                {category.label}
              </h3>

              {/* Items */}
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-1 bg-muted text-muted-foreground font-mono text-xs tracking-wider hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Decorative corners */}
              <div className="absolute top-0 right-0 w-6 h-6 border-r border-t border-border opacity-50 group-hover:border-accent transition-colors" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-l border-b border-border opacity-50 group-hover:border-accent transition-colors" />
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}
