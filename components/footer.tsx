"use client"

import { CompassRose } from "./compass-rose"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-border noise-overlay">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          {/* Compass rose */}
          <CompassRose size={40} className="text-muted-foreground" />

          {/* Copyright */}
          <div className="text-center">
            <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              © {currentYear} Ayman Gharib
            </p>
            <p className="font-mono text-xs tracking-wider text-muted-foreground/60 mt-1">
              Engineered with precision · Tanger, Morocco
            </p>
          </div>

          {/* Coordinate stamp */}
          <div className="font-mono text-[10px] tracking-widest text-muted-foreground/40 uppercase">
            37.7°N, 5.8°W — End of Transmission
          </div>
        </div>
      </div>
    </footer>
  )
}
