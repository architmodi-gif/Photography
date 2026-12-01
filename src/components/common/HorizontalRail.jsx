import { Children, useCallback, useEffect, useId, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HorizontalRail({
  children,
  label = 'Scrollable items',
  className = '',
  itemClassName = '',
  snap = true
}) {
  const railRef = useRef(null)
  const railId = useId()
  const [canScrollBackward, setCanScrollBackward] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(false)

  const updateScrollState = useCallback(() => {
    const rail = railRef.current
    if (!rail) return

    const maxScroll = rail.scrollWidth - rail.clientWidth
    setCanScrollBackward(maxScroll > 1 && rail.scrollLeft > 1)
    setCanScrollForward(maxScroll > 1 && rail.scrollLeft < maxScroll - 1)
  }, [])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return undefined

    updateScrollState()
    rail.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateScrollState)
    observer?.observe(rail)
    Array.from(rail.children).forEach((item) => observer?.observe(item))

    return () => {
      rail.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      observer?.disconnect()
    }
  }, [children, updateScrollState])

  const scrollTo = useCallback((left) => {
    const rail = railRef.current
    if (!rail) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    rail.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [])

  const scrollByPage = (direction) => {
    const rail = railRef.current
    if (!rail) return

    scrollTo(rail.scrollLeft + direction * Math.max(rail.clientWidth * 0.8, 200))
  }

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByPage(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByPage(1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      scrollTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      scrollTo(railRef.current?.scrollWidth ?? 0)
    }
  }

  return (
    <div className={`min-w-0 ${className}`.trim()}>
      <div
        id={railId}
        ref={railRef}
        className="horizontal-rail px-1 py-1"
        data-snap={snap ? 'true' : 'false'}
        role="region"
        aria-label={label}
        aria-keyshortcuts="ArrowLeft ArrowRight Home End"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {Children.toArray(children).map((child, index) => (
          <div
            key={child.key ?? index}
            className={`horizontal-rail__item ${itemClassName}`.trim()}
          >
            {child}
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD3C4] bg-[#F2EBDD] text-[#242321] transition-colors hover:bg-[#E8E0D0] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={`Previous ${label}`}
          aria-controls={railId}
          disabled={!canScrollBackward}
          onClick={() => scrollByPage(-1)}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD3C4] bg-[#F2EBDD] text-[#242321] transition-colors hover:bg-[#E8E0D0] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label={`Next ${label}`}
          aria-controls={railId}
          disabled={!canScrollForward}
          onClick={() => scrollByPage(1)}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
