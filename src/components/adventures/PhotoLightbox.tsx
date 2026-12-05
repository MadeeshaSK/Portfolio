'use client'

import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { AdventurePhoto } from '@/data/adventures'
import PhotoFrame from './PhotoFrame'

interface PhotoLightboxProps {
  photos: AdventurePhoto[]
  title: string
  activeIndex: number
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
}

export default function PhotoLightbox({
  photos,
  title,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const currentPhoto = photos[activeIndex]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((activeIndex + 1) % photos.length)
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, photos.length, onClose, onChangeIndex])

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-gray-900/80 text-gray-300 hover:text-white border border-gray-700"
      >
        <X className="w-5 h-5" />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
            }}
            className="absolute left-3 sm:left-8 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-gray-900/80 text-gray-200 hover:text-white border border-gray-700"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((activeIndex + 1) % photos.length)
            }}
            className="absolute right-3 sm:right-8 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-gray-900/80 text-gray-200 hover:text-white border border-gray-700"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div
        className="max-w-4xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-[50vh] sm:h-[65vh] rounded-xl overflow-hidden border border-gray-800 bg-dark-950">
          <PhotoFrame photo={currentPhoto} alt={currentPhoto?.caption || title} />
        </div>
        <p className="text-sm text-gray-300 text-center">
          {currentPhoto?.caption} ({activeIndex + 1} / {photos.length})
        </p>
      </div>
    </div>
  )
}
