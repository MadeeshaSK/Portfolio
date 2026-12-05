'use client'

import Link from 'next/link'
import {
  MapPin,
  Calendar,
  Camera,
  Clock,
  Route,
  TrendingUp,
  ArrowUpRight,
  Train,
} from 'lucide-react'
import type { AdventureEntry } from '@/data/adventures'
import PhotoFrame from './PhotoFrame'

interface AdventureCardProps {
  entry: AdventureEntry
}

export default function AdventureCard({ entry }: AdventureCardProps) {
  const difficultyBadge =
    entry.difficulty === 'Hard'
      ? 'bg-rose-50 text-rose-700 border-rose-200'
      : entry.difficulty === 'Moderate'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200'

  return (
    <Link
      href={`/adventures/${entry.id}`}
      className="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-emerald-700/30 overflow-hidden group flex flex-col hover:-translate-y-1 transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative h-56 overflow-hidden border-b border-stone-200/80 bg-stone-100">
        <PhotoFrame
          photo={{ src: entry.cover, caption: entry.title }}
          alt={entry.title}
          className="group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent pointer-events-none" />

        {/* Category & Difficulty Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-stone-800 border border-stone-200/80 shadow-sm">
            {entry.category}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border shadow-sm ${difficultyBadge}`}
          >
            {entry.difficulty}
          </span>
        </div>

        {/* Photo Count */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium bg-stone-950/75 backdrop-blur-sm text-white flex items-center gap-1">
          <Camera className="w-3.5 h-3.5 text-emerald-300" />
          {entry.photos.length}
        </span>

        {/* Location overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
          <span className="flex items-center gap-1.5 truncate font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-300 flex-shrink-0" />
            <span className="truncate">{entry.location}</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-600/90 text-[11px] font-medium flex-shrink-0">
            {entry.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
          <span className="flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-emerald-700" />
            {entry.dateLabel}
          </span>
          <span>{entry.district}</span>
        </div>

        <h3 className="text-xl font-bold text-stone-900 group-hover:text-emerald-800 transition-colors duration-200 mb-2.5">
          {entry.title}
        </h3>

        <p className="text-sm text-stone-600 leading-relaxed mb-5 flex-1">
          {entry.summary}
        </p>

        {/* Specs Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 border border-stone-200/80 flex items-center gap-1 font-medium">
            <Route className="w-3 h-3 text-emerald-700" />
            {entry.distanceKm} km
          </span>
          <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 border border-stone-200/80 flex items-center gap-1 font-medium">
            <Clock className="w-3 h-3 text-amber-700" />
            {entry.duration}
          </span>
          {entry.elevationM !== undefined && (
            <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 border border-stone-200/80 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3 text-sky-700" />
              {entry.elevationM} m
            </span>
          )}
          <span className="text-xs px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 border border-stone-200/80 flex items-center gap-1 font-medium">
            <Train className="w-3 h-3 text-stone-600" />
            {entry.transport.join(' · ')}
          </span>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
          <span>Read field notes &amp; photos</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </div>
      </div>
    </Link>
  )
}
