'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Route,
  Clock,
  TrendingUp,
  Mountain,
  Train,
  Compass,
  Camera,
  CheckCircle2,
} from 'lucide-react'
import type { AdventureEntry } from '@/data/adventures'
import PhotoFrame from './PhotoFrame'
import PhotoLightbox from './PhotoLightbox'

interface TripDetailViewProps {
  entry: AdventureEntry
}

export default function TripDetailView({ entry }: TripDetailViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const specs = [
    { label: 'Status', value: entry.status, icon: CheckCircle2 },
    { label: 'Category', value: entry.category, icon: Compass },
    { label: 'Date', value: entry.dateLabel, icon: Calendar },
    {
      label: 'Location',
      value: `${entry.location} (${entry.district})`,
      icon: MapPin,
    },
    { label: 'Distance', value: `${entry.distanceKm} km`, icon: Route },
    { label: 'Duration', value: entry.duration, icon: Clock },
    { label: 'Difficulty', value: entry.difficulty, icon: Mountain },
    { label: 'Transport', value: entry.transport.join(' / '), icon: Train },
  ]

  return (
    <div className="py-8 sm:py-12 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
          <Link
            href="/adventures"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-emerald-800 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Adventures</span>
          </Link>

          <span className="text-xs font-mono text-stone-500">
            {entry.province} · {entry.country}
          </span>
        </div>

        {/* Hero Cover */}
        <div className="relative h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden border border-stone-200 shadow-lg mb-8 bg-stone-900">
          <PhotoFrame
            photo={{ src: entry.cover, caption: entry.title }}
            alt={entry.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
            <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white">
                {entry.status}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-stone-900">
                {entry.category}
              </span>
              {entry.elevationM !== undefined && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-stone-900/80 text-amber-200 border border-amber-300/30 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {entry.elevationM} m
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white">
              {entry.title}
            </h1>
            <p className="text-xs sm:text-base text-stone-200 mt-1.5 sm:mt-2 max-w-2xl line-clamp-3 sm:line-clamp-none">
              {entry.summary}
            </p>
          </div>
        </div>

        {/* Structured Archive Specs Grid */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 mb-8">
          <h2 className="text-xs uppercase tracking-widest text-emerald-800 font-bold mb-4">
            Trip Record Details
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {specs.map((spec) => {
              const Icon = spec.icon
              return (
                <div
                  key={spec.label}
                  className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80"
                >
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1.5 mb-1 font-medium">
                    <Icon className="w-3.5 h-3.5 text-emerald-700" />
                    {spec.label}
                  </div>
                  <div className="text-sm font-semibold text-stone-900">
                    {spec.value}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
            <span className="font-mono">
              GPS: {entry.coordinates.lat.toFixed(4)}° N,{' '}
              {entry.coordinates.lng.toFixed(4)}° E
            </span>
            {entry.gpxFile && (
              <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                GPX Track: {entry.gpxFile}
              </span>
            )}
          </div>
        </div>

        {/* Story & Highlights */}
        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-stone-900">
              Personal Experience &amp; Field Notes
            </h2>
            {entry.story.map((paragraph, idx) => (
              <p key={idx} className="text-stone-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-4 bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-stone-900">Trip Highlights</h2>
            <ul className="space-y-3">
              {entry.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-stone-700"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-700 mt-1.5 flex-shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6">
          <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2 mb-4">
            <Camera className="w-5 h-5 text-emerald-700" />
            Trip Photographs ({entry.photos.length})
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {entry.photos.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 hover:border-emerald-700/50 transition-all text-left bg-stone-100"
              >
                <PhotoFrame
                  photo={photo}
                  alt={photo.caption}
                  compact
                  className="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 to-transparent">
                  <p className="text-xs text-white font-medium">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={entry.photos}
          title={entry.title}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(next) => setLightboxIndex(next)}
        />
      )}
    </div>
  )
}
