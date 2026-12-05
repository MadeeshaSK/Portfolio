'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { MapPin, Route, Clock, Compass, ArrowRight, Mountain } from 'lucide-react'
import type { AdventureEntry, LatLng, TripCategory } from '@/data/adventures'

interface TravelMapSectionProps {
  entries: AdventureEntry[]
}

const ALL_CATEGORIES: { id: TripCategory; label: string }[] = [
  { id: 'Hiking', label: 'Hikes' },
  { id: 'Road Trip', label: 'Road Trips' },
  { id: 'Camping', label: 'Camping' },
  { id: 'Nature', label: 'Nature' },
  { id: 'Heritage', label: 'Heritage' },
]

const BOUNDS = {
  minLat: 5.88,
  maxLat: 9.88,
  minLng: 79.62,
  maxLng: 81.92,
}

function projectToSvg({ lat, lng }: LatLng): { x: number; y: number } {
  const padX = 48
  const padY = 40
  const width = 500 - padX * 2
  const height = 800 - padY * 2

  const x =
    padX + ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * width
  const y =
    padY + ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * height

  return { x, y }
}

const SRI_LANKA_OUTLINE_COORDS: LatLng[] = [
  { lat: 9.83, lng: 80.22 },
  { lat: 9.66, lng: 80.42 },
  { lat: 9.3, lng: 80.78 },
  { lat: 8.85, lng: 81.08 },
  { lat: 8.58, lng: 81.23 },
  { lat: 8.15, lng: 81.48 },
  { lat: 7.72, lng: 81.7 },
  { lat: 7.22, lng: 81.86 },
  { lat: 6.84, lng: 81.83 },
  { lat: 6.45, lng: 81.65 },
  { lat: 6.12, lng: 81.12 },
  { lat: 5.94, lng: 80.54 },
  { lat: 6.02, lng: 80.21 },
  { lat: 6.42, lng: 79.99 },
  { lat: 6.93, lng: 79.84 },
  { lat: 7.21, lng: 79.83 },
  { lat: 7.58, lng: 79.79 },
  { lat: 8.03, lng: 79.72 },
  { lat: 8.55, lng: 79.92 },
  { lat: 8.98, lng: 79.91 },
  { lat: 9.35, lng: 80.02 },
  { lat: 9.67, lng: 79.98 },
  { lat: 9.81, lng: 80.08 },
]

function buildCoastPath(): string {
  return (
    SRI_LANKA_OUTLINE_COORDS.map((coord, idx) => {
      const { x, y } = projectToSvg(coord)
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    }).join(' ') + ' Z'
  )
}

function getPinColor(category: TripCategory): string {
  switch (category) {
    case 'Hiking':
      return '#15803d'
    case 'Road Trip':
      return '#0284c7'
    case 'Camping':
      return '#b45309'
    case 'Nature':
      return '#059669'
    case 'Heritage':
      return '#7c3aed'
  }
}

export default function TravelMapSection({ entries }: TravelMapSectionProps) {
  const [selectedCategories, setSelectedCategories] = useState<TripCategory[]>(
    ALL_CATEGORIES.map((c) => c.id)
  )
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '')

  const visibleEntries = useMemo(
    () => entries.filter((e) => selectedCategories.includes(e.category)),
    [entries, selectedCategories]
  )

  const activeEntry =
    visibleEntries.find((e) => e.id === selectedId) ?? visibleEntries[0] ?? null

  const coastPath = useMemo(() => buildCoastPath(), [])

  const toggleCategory = (category: TripCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const allSelected = selectedCategories.length === ALL_CATEGORIES.length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 min-w-0 bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 gap-3">
          <div>
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-700" />
              Sri Lanka Trail &amp; Destination Map
            </h3>
            <p className="text-xs text-stone-500">
              Select categories below to filter pins &amp; route tracks
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium flex-shrink-0">
            {visibleEntries.length} Pins
          </span>
        </div>

        {/* Interactive Category Checkboxes */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <button
            type="button"
            onClick={() =>
              setSelectedCategories(
                allSelected ? [] : ALL_CATEGORIES.map((c) => c.id)
              )
            }
            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 transition-colors"
          >
            {allSelected ? 'Clear All' : 'Select All'}
          </button>

          {ALL_CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat.id)
            const count = entries.filter((e) => e.category === cat.id).length
            const color = getPinColor(cat.id)

            return (
              <label
                key={cat.id}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-all select-none ${
                  checked
                    ? 'bg-emerald-50/70 border-emerald-300 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCategory(cat.id)}
                  className="w-3.5 h-3.5 accent-emerald-700 rounded cursor-pointer"
                />
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span>{cat.label}</span>
                <span className="text-[11px] text-stone-400">({count})</span>
              </label>
            )
          })}
        </div>

        <div className="relative rounded-xl bg-[#eef3ef] border border-stone-200 p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 500 800"
            className="w-full max-w-[390px] h-auto max-h-[520px]"
            role="img"
            aria-label="Interactive Sri Lanka travel map"
          >
            <g stroke="rgba(120, 113, 108, 0.14)" strokeWidth="1">
              {[150, 300, 450, 600].map((y) => (
                <line key={`h-${y}`} x1="20" y1={y} x2="480" y2={y} />
              ))}
              {[120, 250, 380].map((x) => (
                <line key={`v-${x}`} x1={x} y1="20" x2={x} y2="780" />
              ))}
            </g>

            {/* Sri Lanka Silhouette */}
            <path
              d={coastPath}
              fill="#d8e8dc"
              stroke="#2d6a4f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* GPS Tracks */}
            {visibleEntries.map((entry) => {
              if (!entry.routeTrack || entry.routeTrack.length < 2) return null
              const points = entry.routeTrack
                .map((p) => {
                  const { x, y } = projectToSvg(p)
                  return `${x.toFixed(1)},${y.toFixed(1)}`
                })
                .join(' ')
              const isSelected = activeEntry?.id === entry.id
              return (
                <polyline
                  key={`track-${entry.id}`}
                  points={points}
                  fill="none"
                  stroke={isSelected ? '#b45309' : 'rgba(21, 128, 61, 0.45)'}
                  strokeWidth={isSelected ? 3.5 : 2}
                  strokeDasharray={isSelected ? 'none' : '4 4'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )
            })}

            {/* Location Pins */}
            {visibleEntries.map((entry) => {
              const { x, y } = projectToSvg(entry.coordinates)
              const isSelected = activeEntry?.id === entry.id
              const color = getPinColor(entry.category)

              return (
                <g
                  key={entry.id}
                  onClick={() => setSelectedId(entry.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={x} cy={y} r="18" fill={color} opacity="0.2" />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 9 : 6.5}
                    fill={color}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  {isSelected && (
                    <text
                      x={x + 13}
                      y={y + 4}
                      fill="#1c1917"
                      fontSize="13"
                      fontWeight="700"
                    >
                      {entry.district}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {/* Selected Pin Inspector */}
      <div className="lg:col-span-5 min-w-0 space-y-4">
        {activeEntry ? (
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold mb-1">
                  <span>{activeEntry.category}</span>
                  <span>·</span>
                  <span>{activeEntry.province}</span>
                </div>
                <h4 className="text-2xl font-bold text-stone-900">
                  {activeEntry.title}
                </h4>
                <p className="text-sm text-stone-500 flex items-center gap-1.5 mt-1">
                  <MapPin className="w-4 h-4 text-emerald-700" />
                  {activeEntry.location} ({activeEntry.district} District)
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                {activeEntry.status}
              </span>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {activeEntry.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                <span className="text-stone-500 block mb-1">Coordinates</span>
                <span className="font-mono text-stone-800 font-medium">
                  {activeEntry.coordinates.lat.toFixed(4)}° N,{' '}
                  {activeEntry.coordinates.lng.toFixed(4)}° E
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                <span className="text-stone-500 block mb-1">Distance &amp; Time</span>
                <span className="text-stone-800 font-semibold flex items-center gap-1.5">
                  <Route className="w-3.5 h-3.5 text-emerald-700" />
                  {activeEntry.distanceKm} km · {activeEntry.duration}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                <span className="text-stone-500 block mb-1">Difficulty</span>
                <span className="text-stone-800 font-semibold flex items-center gap-1.5">
                  <Mountain className="w-3.5 h-3.5 text-amber-700" />
                  {activeEntry.difficulty}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                <span className="text-stone-500 block mb-1">Transport</span>
                <span className="text-stone-800 font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-700" />
                  {activeEntry.transport.join(' + ')}
                </span>
              </div>
            </div>

            <Link
              href={`/adventures/${activeEntry.id}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors group"
            >
              <span>Open Full Trip Journal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 text-center space-y-3">
            <p className="text-sm text-stone-600">
              No map categories selected. Check a category box to view pins.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategories(ALL_CATEGORIES.map((c) => c.id))}
              className="px-4 py-2 rounded-full bg-emerald-800 text-white text-xs font-semibold"
            >
              Show All Pins
            </button>
          </div>
        )}

        {/* Quick Pin Switcher */}
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4">
          <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold mb-3">
            Visible Locations ({visibleEntries.length})
          </p>
          <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {visibleEntries.map((entry) => {
              const active = entry.id === activeEntry?.id
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-semibold'
                      : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="truncate">{entry.title}</span>
                  <span className="text-stone-500 ml-2 flex-shrink-0">
                    {entry.district}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
