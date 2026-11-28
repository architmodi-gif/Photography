import { useState, useRef, useCallback, useEffect } from 'react'
import { Sliders, Camera, Eye, ArrowLeftRight } from 'lucide-react'

/**
 * BeforeAfterSlider — Interactive split-screen visual comparator.
 * Designed for photography lessons to isolate optical differences.
 * Features touch and mouse dragging, keyboard arrow navigation, 
 * verified EXIF labels, and high-contrast darkroom matte frame.
 */
export default function BeforeAfterSlider({
  badImage,
  goodImage,
  badLabel = 'Before / Common Pitfall',
  goodLabel = 'After / Corrected Technique',
  badExif,
  goodExif,
  title,
  description
}) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPos(percent)
  }, [])

  const onTouchMove = useCallback((e) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }, [isDragging, handleMove])

  const onMouseMove = useCallback((e) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }, [isDragging, handleMove])

  const onStopDragging = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', onStopDragging)
      window.addEventListener('touchmove', onTouchMove, { passive: true })
      window.addEventListener('touchend', onStopDragging)
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onStopDragging)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onStopDragging)
    }
  }, [isDragging, onMouseMove, onTouchMove, onStopDragging])

  // Keyboard accessibility
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSliderPos((prev) => Math.max(prev - 5, 0))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSliderPos((prev) => Math.min(prev + 5, 100))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSliderPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPos(100)
    }
  }

  return (
    <div className="my-8 space-y-3">
      {/* Optional Title & Pedagogical Description */}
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

      {/* Darkroom Matte Frame for optical contrast isolation */}
      <div className="bg-[#1C1B19] p-2 sm:p-3 rounded-xl border border-[#DCD3C4] shadow-md">
        {/* Comparator Instructions Header */}
        <div className="flex items-center justify-between text-[11px] font-mono text-[#DCD3C4] px-1 pb-2">
          <div className="flex items-center space-x-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#C77B43]" />
            <span className="tracking-wide uppercase">Compare the examples</span>
          </div>
          <div className="hidden sm:flex items-center space-x-1 text-[10px] text-[#A39A8E]">
            <span>Drag handle or tap to compare</span>
          </div>
        </div>

        {/* Viewport Frame */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-lg select-none cursor-ew-resize touch-none bg-[#11100E]"
          onMouseDown={(e) => {
            setIsDragging(true)
            handleMove(e.clientX)
          }}
          onTouchStart={(e) => {
            setIsDragging(true)
            handleMove(e.touches[0].clientX)
          }}
          role="slider"
          aria-label="Before and after photographic comparison slider"
          aria-valuenow={Math.round(sliderPos)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {/* Layer 1: "Good" After Image (Right/Full base) */}
          <img
            src={goodImage}
            alt={goodLabel}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            loading="lazy"
          />

          {/* Top-Right Badge: Good Label */}
          <div className="absolute top-2.5 right-2.5 z-10 bg-[#242321]/90 backdrop-blur-sm border border-[#C77B43]/50 text-[#F2EBDD] text-[10px] sm:text-xs font-mono font-medium px-2 sm:px-2.5 py-1 rounded shadow-sm flex items-center space-x-1 pointer-events-none max-w-[45%] truncate">
            <Eye className="w-3 h-3 text-[#C77B43] shrink-0" />
            <span className="truncate">{goodLabel}</span>
          </div>

          {/* Layer 2: "Bad" Before Image (Left/Clipped layer) */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ width: `${sliderPos}%` }}
          >
            <div
              className="relative h-full"
              style={{
                width: sliderPos > 0 ? `${10000 / sliderPos}%` : '100%',
                maxWidth: 'none'
              }}
            >
              <img
                src={badImage}
                alt={badLabel}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Top-Left Badge: Bad Label */}
          <div className="absolute top-2.5 left-2.5 z-10 bg-[#242321]/90 backdrop-blur-sm border border-[#DCD3C4]/30 text-[#DCD3C4] text-[10px] sm:text-xs font-mono font-medium px-2 sm:px-2.5 py-1 rounded shadow-sm flex items-center space-x-1 pointer-events-none max-w-[45%] truncate">
            <Sliders className="w-3 h-3 text-[#A39A8E] shrink-0" />
            <span className="truncate">{badLabel}</span>
          </div>

          {/* Split Divider Bar */}
          <div
            className="absolute top-0 bottom-0 z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            {/* Vertical hairline */}
            <div className="w-[2px] h-full bg-[#C77B43] shadow-[0_0_8px_rgba(199,123,67,0.7)]" />

            {/* Tactile Grab Handle */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#242321] border-2 border-[#C77B43] shadow-lg flex items-center justify-center pointer-events-auto">
              <div className="flex items-center space-x-0.5 text-[#F2EBDD]">
                <span className="text-[10px] font-bold">&lsaquo;</span>
                <span className="text-[10px] font-bold">&rsaquo;</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dual EXIF Verification Bar */}
        {(badExif || goodExif) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5 pt-2 border-t border-[#33312D] text-[11px] font-mono">
            {badExif && (
              <div className="flex items-center space-x-1.5 text-[#A39A8E] bg-[#141312] px-2 py-1.5 rounded">
                <Camera className="w-3 h-3 text-[#6E675D] shrink-0" />
                <span className="text-[#6E675D] font-bold">LEFT:</span>
                <span
                  className="truncate text-[#C5BFB2]"
                  dangerouslySetInnerHTML={{ __html: badExif }}
                />
              </div>
            )}
            {goodExif && (
              <div className="flex items-center space-x-1.5 text-[#A39A8E] bg-[#141312] px-2 py-1.5 rounded">
                <Camera className="w-3 h-3 text-[#C77B43] shrink-0" />
                <span className="text-[#C77B43] font-bold">RIGHT:</span>
                <span
                  className="truncate text-[#F2EBDD]"
                  dangerouslySetInnerHTML={{ __html: goodExif }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
