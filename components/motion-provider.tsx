"use client"

import { LazyMotion } from "framer-motion"

// Load features as a separate async chunk.
// This means server + client hydration both render m.X with NO inline styles → no mismatch.
// After hydration the chunk loads and all entrance animations play.
const loadFeatures = () =>
  import("framer-motion").then((mod) => mod.domAnimation)

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>
}
