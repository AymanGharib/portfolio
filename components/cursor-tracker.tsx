"use client"

import { useState, useEffect, useRef } from "react"

const BASE_LAT = 35.7595
const BASE_LNG = 5.8330
const LAT_RANGE = 0.4
const LNG_RANGE = 0.6

export function CursorTracker() {
  const [coords, setCoords] = useState({ lat: BASE_LAT, lng: BASE_LNG })
  const [visible, setVisible] = useState(false)
  const [locked, setLocked] = useState(false)
  const rafRef = useRef<number | null>(null)
  const pendingRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e: MouseEvent) => {
      pendingRef.current = { x: e.clientX, y: e.clientY }
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        const { x, y } = pendingRef.current
        const lat = BASE_LAT + LAT_RANGE * (0.5 - y / window.innerHeight)
        const lng = BASE_LNG + LNG_RANGE * (x / window.innerWidth - 0.5)
        setCoords({ lat, lng })
        setVisible(true)
        rafRef.current = null
      })
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener("mousemove", handleMouseMove)
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    document.documentElement.addEventListener("mouseenter", handleMouseEnter)

    // Lock-on effect on mount
    const lockTimer = setTimeout(() => setLocked(true), 1800)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter)
      clearTimeout(lockTimer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 pointer-events-none select-none transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="bg-background/85 backdrop-blur-sm border border-border px-3 py-2.5 font-mono text-xs tracking-wider">
        {/* Header row */}
        <div className="flex items-center gap-2 mb-2 text-muted-foreground uppercase">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              locked ? "bg-green-500" : "bg-accent animate-pulse"
            }`}
          />
          {locked ? "TRACKING" : "ACQUIRING"}
        </div>

        {/* Coordinates */}
        <div className="space-y-0.5">
          <div>
            <span className="text-muted-foreground">LAT </span>
            <span className="text-accent tabular-nums">
              {coords.lat.toFixed(4)}°N
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">LNG </span>
            <span className="text-accent tabular-nums">
              {Math.abs(coords.lng).toFixed(4)}°W
            </span>
          </div>
        </div>

        {/* Corner marks */}
        <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-border" />
        <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-border" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-border" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-border" />
      </div>
    </div>
  )
}
