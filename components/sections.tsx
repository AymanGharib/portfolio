"use client"

import dynamic from "next/dynamic"
import { CursorTracker } from "@/components/cursor-tracker"

const Experience = dynamic(
  () => import("@/components/experience").then((m) => ({ default: m.Experience })),
  { ssr: false }
)
const Projects = dynamic(
  () => import("@/components/projects").then((m) => ({ default: m.Projects })),
  { ssr: false }
)
const Certifications = dynamic(
  () => import("@/components/certifications").then((m) => ({ default: m.Certifications })),
  { ssr: false }
)
const Skills = dynamic(
  () => import("@/components/skills").then((m) => ({ default: m.Skills })),
  { ssr: false }
)
const Contact = dynamic(
  () => import("@/components/contact").then((m) => ({ default: m.Contact })),
  { ssr: false }
)
const Footer = dynamic(
  () => import("@/components/footer").then((m) => ({ default: m.Footer })),
  { ssr: false }
)

export function Sections() {
  return (
    <>
      <CursorTracker />
      <Experience />
      <Projects />
      <Certifications />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}
