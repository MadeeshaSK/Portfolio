'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Code2 } from 'lucide-react'
import type { AdventurePhoto } from '@/data/adventures'
import PhotoFrame from './PhotoFrame'

interface CoverFlowCarouselProps {
  photos: AdventurePhoto[]
  autoPlayMs?: number
}

function BarcodeGraphic() {
  const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3]
  let x = 0
  return (
    <svg
      viewBox="0 0 64 26"
      className="w-12 sm:w-14 h-5 sm:h-6 flex-shrink-0 text-slate-800"
      aria-hidden="true"
    >
      {bars.map((width, idx) => {
        const currentX = x
        x += width + (idx % 2 === 0 ? 1.5 : 2)
        return (
          <rect
            key={idx}
            x={currentX}
            y={2}
            width={width}
            height={22}
            rx={0.4}
            fill="currentColor"
          />
        )
      })}
    </svg>
  )
}

export default function CoverFlowCarousel({
  photos,
  autoPlayMs = 3500,
}: CoverFlowCarouselProps) {
  const router = useRouter()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [stageWidth, setStageWidth] = useState(1000)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const pointerStartX = useRef<number | null>(null)
  const didDrag = useRef(false)
  const total = photos.length

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  // Track stage width for responsive 3D spacing on phones, tablets & desktops
  useEffect(() => {
    const el = stageRef.current
    if (!el) return

    const updateWidth = () => setStageWidth(el.clientWidth)
    updateWidth()

    const observer = new ResizeObserver(updateWidth)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Auto-sliding with pause on hover / touch / drag
  useEffect(() => {
    if (isPaused || total <= 1) return
    const timer = setInterval(() => {
      goNext()
    }, autoPlayMs)
    return () => clearInterval(timer)
  }, [isPaused, total, autoPlayMs, goNext])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goPrev()
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX
    didDrag.current = false
    setIsPaused(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    if (Math.abs(e.clientX - pointerStartX.current) > 12) {
      didDrag.current = true
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current !== null) {
      const delta = e.clientX - pointerStartX.current
      if (Math.abs(delta) >= 35) {
        if (delta < 0) {
          goNext()
        } else {
          goPrev()
        }
      }
    }
    pointerStartX.current = null
    setIsPaused(false)
  }

  const handlePointerCancel = () => {
    pointerStartX.current = null
    setIsPaused(false)
  }

  if (total === 0) return null

  const getSignedOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  const isMobile = stageWidth < 520
  const isTablet = stageWidth >= 520 && stageWidth < 860
  const cardWidth = isMobile ? 236 : isTablet ? 290 : 340
  const stepOneX = isMobile ? 115 : isTablet ? 165 : 215
  const stepTwoX = isMobile ? 190 : isTablet ? 275 : 355

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="3D auto-sliding adventure highlights carousel"
      className="relative select-none focus:outline-none py-2"
    >
      {/* 3D Perspective Stage — touch-pan-y preserves vertical page scroll */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className="relative h-[370px] sm:h-[420px] lg:h-[450px] w-full flex items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
        style={{ perspective: '1200px' }}
      >
        {photos.map((photo, idx) => {
          const offset = getSignedOffset(idx)
          const absOffset = Math.abs(offset)

          const isVisible = absOffset <= 2
          const isCenter = offset === 0

          const translateX =
            offset === 0
              ? 0
              : offset < 0
              ? -(absOffset === 1 ? stepOneX : stepTwoX)
              : absOffset === 1
              ? stepOneX
              : stepTwoX

          const rotateY = offset === 0 ? 0 : offset < 0 ? 38 : -38
          const scale =
            offset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.66
          const opacity =
            offset === 0 ? 1 : absOffset === 1 ? 0.88 : absOffset === 2 ? 0.42 : 0
          const zIndex = 30 - absOffset * 10

          return (
            <div
              key={`${photo.src}-${idx}`}
              onClick={() => {
                if (didDrag.current) return
                if (isCenter) {
                  if (photo.entryId) {
                    router.push(`/adventures/${photo.entryId}`)
                  }
                } else {
                  setActiveIndex(idx)
                }
              }}
              style={{
                width: `${cardWidth}px`,
                transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity: isVisible ? opacity : 0,
                zIndex,
                transition: 'transform 0.6s ease, opacity 0.6s ease',
                pointerEvents: isVisible ? 'auto' : 'none',
                transformStyle: 'preserve-3d',
              }}
              className="absolute cursor-pointer"
            >
              {/* White Card with Light Blue Border & Soft Shadow */}
              <div
                className={`bg-white rounded-2xl border-2 border-sky-200 shadow-[0_18px_45px_rgba(14,165,233,0.16)] overflow-hidden flex flex-col ${
                  isCenter ? 'ring-2 ring-sky-300/60' : ''
                }`}
              >
                {/* Top Bar: Logo left + Year right */}
                <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between border-b border-sky-100">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-gradient-to-br from-emerald-500 to-sky-500 flex items-center justify-center text-white">
                      <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold tracking-tight text-slate-800">
                      MadeeshaSK
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold tracking-wider text-blue-600">
                    {photo.yearBadge || '2K26'}
                  </span>
                </div>

                {/* Middle: Large Photo */}
                <div className="relative h-44 sm:h-56 lg:h-60 bg-slate-100 overflow-hidden">
                  <PhotoFrame photo={photo} alt={photo.caption} />
                </div>

                {/* Bottom: Full Uncut Caption left + Barcode right */}
                <div className="px-3.5 sm:px-4 py-3 bg-white flex items-center justify-between gap-2.5 sm:gap-3 min-h-[70px] sm:min-h-[78px]">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-[13px] leading-snug font-semibold text-slate-800 break-words">
                      {photo.caption}
                    </p>
                    {photo.location && (
                      <p className="text-[10px] sm:text-[11px] text-sky-600 font-medium mt-0.5 break-words">
                        {photo.location}
                      </p>
                    )}
                  </div>
                  <BarcodeGraphic />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
