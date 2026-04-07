"use client"

interface CompassRoseProps {
  className?: string
  size?: number
}

export function CompassRose({ className = "", size = 120 }: CompassRoseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="2 2"
        opacity="0.5"
      />
      <circle
        cx="50"
        cy="50"
        r="42"
        stroke="currentColor"
        strokeWidth="0.3"
        opacity="0.3"
      />
      
      {/* Main compass points */}
      {/* North */}
      <polygon
        points="50,5 46,50 54,50"
        fill="currentColor"
        opacity="0.8"
      />
      <polygon
        points="50,5 46,50 50,45"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* South */}
      <polygon
        points="50,95 46,50 54,50"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* East */}
      <polygon
        points="95,50 50,46 50,54"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* West */}
      <polygon
        points="5,50 50,46 50,54"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* Diagonal points */}
      {/* NE */}
      <polygon
        points="82,18 50,46 54,50"
        fill="currentColor"
        opacity="0.3"
      />
      {/* SE */}
      <polygon
        points="82,82 50,54 54,50"
        fill="currentColor"
        opacity="0.3"
      />
      {/* SW */}
      <polygon
        points="18,82 50,54 46,50"
        fill="currentColor"
        opacity="0.3"
      />
      {/* NW */}
      <polygon
        points="18,18 50,46 46,50"
        fill="currentColor"
        opacity="0.3"
      />
      
      {/* Center circle */}
      <circle
        cx="50"
        cy="50"
        r="4"
        fill="currentColor"
        opacity="0.6"
      />
      <circle
        cx="50"
        cy="50"
        r="2"
        fill="currentColor"
      />
      
      {/* Cardinal direction labels */}
      <text
        x="50"
        y="15"
        textAnchor="middle"
        fontSize="6"
        fill="currentColor"
        style={{ fontFamily: "monospace" }}
        opacity="0.7"
      >
        N
      </text>
      <text
        x="50"
        y="92"
        textAnchor="middle"
        fontSize="6"
        fill="currentColor"
        style={{ fontFamily: "monospace" }}
        opacity="0.7"
      >
        S
      </text>
      <text
        x="88"
        y="52"
        textAnchor="middle"
        fontSize="6"
        fill="currentColor"
        style={{ fontFamily: "monospace" }}
        opacity="0.7"
      >
        E
      </text>
      <text
        x="12"
        y="52"
        textAnchor="middle"
        fontSize="6"
        fill="currentColor"
        style={{ fontFamily: "monospace" }}
        opacity="0.7"
      >
        W
      </text>
      
      {/* Degree marks */}
      {[...Array(36)].map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180
        const x1 = 50 + 45 * Math.sin(angle)
        const y1 = 50 - 45 * Math.cos(angle)
        const x2 = 50 + (i % 9 === 0 ? 40 : 43) * Math.sin(angle)
        const y2 = 50 - (i % 9 === 0 ? 40 : 43) * Math.cos(angle)
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={i % 9 === 0 ? "0.5" : "0.3"}
            opacity={i % 9 === 0 ? "0.6" : "0.3"}
          />
        )
      })}
    </svg>
  )
}
