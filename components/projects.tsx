"use client"

import { m } from "framer-motion"
import { ProjectCard } from "./project-card"
import { CompassRose } from "./compass-rose"

const projects = [
  {
    title: "DSA Agent MVP",
    description:
      "AI-powered data analysis platform built for Compaslytics. Three event-driven AWS pipelines handle data ingestion (S3 + Lambda), LangChain-based multi-agent analysis (ECS + Vector DB), and real-time dashboard generation. Entire infra provisioned with Terraform and deployed CI/CD-ready for a pre-seed startup launch.",
    stack: ["AWS Lambda", "ECS", "S3", "Vector DB", "LangChain", "Terraform"],
    tags: ["AI/ML", "AWS", "Serverless", "LangChain", "Terraform"],
    status: "MISSION COMPLETE" as const,
  },
  {
    title: "CSVR — Continuous Security Vulnerability Remediation",
    description:
      "Multi-agent security platform with a full Scanner → Enricher → Remediator → Validator pipeline over RabbitMQ. The AI Remediator Agent uses a hybrid approach: deterministic rules for simple CVEs and LLM + MCP tools (GitHub, CVE DB, Docker, Azure DevOps) for complex cases — auto-generating PRs with structured fix summaries. KEDA autoscales validator workloads; PostgreSQL tracks state. Topped with a real-time Security Dashboard and REST API.",
    stack: ["RabbitMQ", "KEDA", "PostgreSQL", "Kubernetes", "LLM", "MCP Tools"],
    tags: ["Security", "AI Agent", "Kubernetes", "RabbitMQ", "MCP"],
    status: "MISSION COMPLETE" as const,
  },
  {
    title: "Windows AI Incident Investigator",
    description:
      "AI-powered incident investigation pipeline for Windows hosts. Prometheus scrapes windows_exporter metrics; Alertmanager forwards alerts to a FastAPI Correlator that enriches each alert with Prometheus range data and Loki Windows Event Log evidence. The enriched incident is published to RabbitMQ and consumed by a Claude Agent SDK agent that selects the right skill pack, invokes MCP tools (get_prometheus_range, get_windows_events, execute_powershell), and produces a structured root-cause + remediation report.",
    stack: ["Claude Agent SDK", "MCP Tools", "Prometheus", "Loki", "RabbitMQ", "FastAPI", "Docker"],
    tags: ["AI Agent", "AIOps", "MCP", "Windows", "Observability"],
    status: "ACTIVE" as const,
  },
  {
    title: "A2A Agent Platform — Azure DevOps Access Bot",
    description:
      "Production-ready A2A (Agent-to-Agent) compliant platform using the Claude Agent SDK. The ADO Access Bot reads JIRA tickets, extracts email addresses, and automatically provisions Azure DevOps users with correct licenses and project permissions via the Member Entitlement API. Exposes a JSON-RPC 2.0 API with session continuity, cost tracking, and centralized logging. Front-door gateway + state-manager + dashboard-api round out the platform.",
    stack: ["Claude Agent SDK", "A2A Protocol", "MCP Tools", "FastAPI", "RabbitMQ", "PostgreSQL"],
    tags: ["AI Agent", "A2A", "Claude SDK", "Azure DevOps", "Automation"],
    status: "MISSION COMPLETE" as const,
  },
  {
    title: "FinTech Cloud-Native Application",
    description:
      "Production-grade microservices banking platform on Amazon EKS. Full CI/CD with Jenkins, Istio service mesh for traffic management, mTLS, and circuit breaking, plus observability with Prometheus, Grafana, and Kiali. GitOps deployments via ArgoCD with declarative Terraform infrastructure.",
    stack: ["Amazon EKS", "Docker", "Kubernetes", "Jenkins", "Istio", "Prometheus", "Grafana", "ArgoCD", "Terraform"],
    tags: ["EKS", "Kubernetes", "Istio", "GitOps", "FinTech"],
    status: "MISSION COMPLETE" as const,
    link: "https://github.com/AymanGharib/ebank-vfinal",
  },
  {
    title: "Kubernetes HA Cluster (kubeadm)",
    description:
      "Self-managed, highly available Kubernetes cluster bootstrapped with kubeadm — multi-master control plane with stacked etcd, load-balanced API server, and automated worker node join. Documented end-to-end for reproducible on-prem or bare-metal deployments.",
    stack: ["kubeadm", "Kubernetes", "etcd", "HAProxy", "Linux"],
    tags: ["Kubernetes", "HA", "kubeadm", "Infrastructure", "On-Prem"],
    status: "MISSION COMPLETE" as const,
    link: "https://github.com/AymanGharib/kubeadm-HA-cluster",
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-muted/30 noise-overlay">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">§ 003 — EXPEDITIONS</div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide">
            Projects
          </h2>
          <p className="mt-4 text-muted-foreground font-sans leading-relaxed max-w-2xl">
            Mission briefing dossiers documenting significant engineering expeditions 
            and their outcomes.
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

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
