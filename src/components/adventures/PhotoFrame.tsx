'use client'

import { useState } from 'react'
import { Camera, Mountain } from 'lucide-react'
import type { AdventurePhoto } from '@/data/adventures'

interface PhotoFrameProps {
  photo?: AdventurePhoto
  alt: string
  className?: string
  compact?: boolean
}

export default function PhotoFrame({
  photo,
  alt,
  className = '',
  compact = false,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false)
  const hasSrc = Boolean(photo?.src) && !failed

  if (hasSrc && photo?.src) {
    return (
      <img
        src={photo.src}
        alt={photo.caption || alt}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-dark-800 via-dark-900 to-dark-950 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.16),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(6,214,160,0.12),transparent_55%)]" />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div
          className={`${
            compact ? 'w-10 h-10' : 'w-14 h-14'
          } rounded-full bg-primary-500/15 border border-primary-500/30 flex items-center justify-center`}
        >
          <Mountain className={`${compact ? 'w-5 h-5' : 'w-7 h-7'} text-primary-400`} />
        </div>
        {photo?.caption && (
          <p
            className={`${
              compact ? 'text-xs line-clamp-2' : 'text-sm max-w-xs'
            } text-gray-300 font-medium`}
          >
            {photo.caption}
          </p>
        )}
        <span className="text-[11px] text-primary-400/80 flex items-center gap-1">
          <Camera className="w-3 h-3" />
          Photo slot ready
        </span>
      </div>
    </div>
  )
}
