import { useState } from 'react'
import { Grid, Compass, Disc, Maximize2, Info } from 'lucide-react'

/**
 * CompositionGridOverlay — Interactive SVG composition overlay explorer.
 * Allows students to overlay Rule of Thirds, Golden Ratio (Phi Spiral),
 * Leading Lines, and Horizon Level over authentic photographs.
 */
export default function CompositionGridOverlay({
  imageSrc = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
  title = 'Interactive Compositional Armatures',
  description = 'Toggle geometric overlays to understand how visual weight, diagonal vectors, and natural eye flow are structured.',
  exif = ''
}) {
  const [activeGrid, setActiveGrid] = useState('thirds') // 'none' | 'thirds' | 'spiral' | 'diagonals' | 'center'

  const gridOptions = [
    { id: 'thirds', label: 'Rule of Thirds', icon: Grid, explanation: 'Two horizontal and two vertical lines create four intersections (power points) where the human eye naturally lands first.' },
    { id: 'spiral', label: 'Golden Spiral', icon: Disc, explanation: 'The Fibonacci logarithmic phi spiral guides the eye smoothly from the macro scene into the tightest point of interest.' },
    { id: 'diagonals', label: 'Leading Lines', icon: Compass, explanation: 'Diagonal vectors pull the viewer’s eye inward from the corners toward vanishing perspective points.' },
    { id: 'center', label: 'Horizon & Center', icon: Maximize2, explanation: 'Symmetry and strict horizon leveling keep architectural lines perpendicular and avoid jarring tilt.' },
    { id: 'none', label: 'Clean Photo', icon: Info, explanation: 'View the unassisted photograph to see if the composition stands on its own merits.' }
  ]

  const currentOption = gridOptions.find(o => o.id === activeGrid) || gridOptions[0]

  return (
    <div className="my-8 space-y-3">
      {/* Title & Description */}
      {(title || description) && (
        <div className="border-l-2 border-[#C77B43] pl-3 py-0.5 space-y-1">
          {title && (
            <h4 className="font-serif font-bold text-base sm:text-lg text-[#242321]">
              {title}
            </h4>
          )}
          {description && (
            <p className="text-xs sm:text-sm text-[#6E675D] leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Frame Container */}
      <div className="bg-[#1C1B19] p-2.5 sm:p-4 rounded-xl border border-[#DCD3C4] shadow-md space-y-3">
        {/* Toggle Controls Toolbar */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pb-1 border-b border-[#33312D]">
          {gridOptions.map((opt) => {
            const Icon = opt.icon
            const isActive = activeGrid === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveGrid(opt.id)}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded text-xs font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-[#C77B43] ${
                  isActive
                    ? 'bg-[#C77B43] text-[#242321] font-bold shadow-sm'
                    : 'bg-[#282623] text-[#DCD3C4] hover:bg-[#383531] hover:text-[#F2EBDD]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#242321]' : 'text-[#C77B43]'}`} />
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>

        {/* Photographic Canvas with SVG Overlays */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-lg bg-[#11100E] select-none">
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />

          {/* SVG Overlays */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {/* 1. Rule of Thirds */}
            {activeGrid === 'thirds' && (
              <g stroke="rgba(242, 235, 221, 0.75)" strokeWidth="0.5" strokeDasharray="1.5,1.5">
                {/* Vertical Lines */}
                <line x1="33.33" y1="0" x2="33.33" y2="100" />
                <line x1="66.66" y1="0" x2="66.66" y2="100" />
                {/* Horizontal Lines */}
                <line x1="0" y1="33.33" x2="100" y2="33.33" />
                <line x1="0" y1="66.66" x2="100" y2="66.66" />
                {/* 4 Power Intersection Points */}
                <circle cx="33.33" cy="33.33" r="1.8" fill="#C77B43" stroke="#F2EBDD" strokeWidth="0.5" />
                <circle cx="66.66" cy="33.33" r="1.8" fill="#C77B43" stroke="#F2EBDD" strokeWidth="0.5" />
                <circle cx="33.33" cy="66.66" r="1.8" fill="#C77B43" stroke="#F2EBDD" strokeWidth="0.5" />
                <circle cx="66.66" cy="66.66" r="1.8" fill="#C77B43" stroke="#F2EBDD" strokeWidth="0.5" />
              </g>
            )}

            {/* 2. Golden Ratio / Phi Spiral */}
            {activeGrid === 'spiral' && (
              <g>
                {/* Golden Section subdivision rectangles */}
                <path
                  d="M 0,0 H 100 V 100 H 0 Z M 61.8,0 V 100 M 61.8,61.8 H 100 M 76.4,61.8 V 100 M 76.4,76.4 H 61.8"
                  fill="none"
                  stroke="rgba(242, 235, 221, 0.4)"
                  strokeWidth="0.4"
                  strokeDasharray="1,1"
                />
                {/* Smooth Golden Spiral approximation curve */}
                <path
                  d="M 0,100 A 100,100 0 0,1 100,0 A 61.8,61.8 0 0,1 61.8,61.8 A 38.2,38.2 0 0,1 23.6,23.6 A 23.6,23.6 0 0,1 47.2,0"
                  fill="none"
                  stroke="#C77B43"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
                {/* Golden Focal Point */}
                <circle cx="61.8" cy="61.8" r="2" fill="#C77B43" stroke="#F2EBDD" strokeWidth="0.6" />
              </g>
            )}

            {/* 3. Leading Lines / Diagonals */}
            {activeGrid === 'diagonals' && (
              <g stroke="rgba(242, 235, 221, 0.7)" strokeWidth="0.5" strokeDasharray="2,2">
                {/* Corner to Corner Vectors */}
                <line x1="0" y1="0" x2="100" y2="100" stroke="#C77B43" strokeWidth="0.7" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="#C77B43" strokeWidth="0.7" />
                {/* Secondary harmonious diagonals */}
                <line x1="0" y1="50" x2="100" y2="100" />
                <line x1="0" y1="50" x2="100" y2="0" />
                <line x1="100" y1="50" x2="0" y2="100" />
                <line x1="100" y1="50" x2="0" y2="0" />
              </g>
            )}

            {/* 4. Center Crosshair & Horizon */}
            {activeGrid === 'center' && (
              <g stroke="#C77B43" strokeWidth="0.6">
                {/* Horizon Line */}
                <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="3,2" />
                {/* Vertical Center Axis */}
                <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="3,2" />
                {/* Center Target Box */}
                <rect x="45" y="45" width="10" height="10" fill="none" stroke="#F2EBDD" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="1.5" fill="#C77B43" />
              </g>
            )}
          </svg>
        </div>

        {/* Pedagogy Rationale Bar & EXIF */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1 border-t border-[#33312D] text-xs">
          <div className="flex items-center space-x-2 text-[#DCD3C4]">
            <span className="font-mono text-[#C77B43] font-bold uppercase text-[11px]">
              {currentOption.label}:
            </span>
            <span className="text-[#C5BFB2] text-[11px] leading-tight">
              {currentOption.explanation}
            </span>
          </div>

          {exif && (
            <div
              className="font-mono text-[10px] sm:text-[11px] text-[#A39A8E] bg-[#141312] px-2 py-1 rounded shrink-0 self-end sm:self-auto"
              dangerouslySetInnerHTML={{ __html: exif }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
