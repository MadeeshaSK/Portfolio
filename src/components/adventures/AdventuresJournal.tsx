'use client'

import { useState, useMemo } from 'react'
import { MapPin, Camera, Route, Mountain, Compass } from 'lucide-react'
import {
  getSortedAdventures,
  getAdventureStats,
  getAllArchivePhotos,
} from '@/data/adventures'
import AdventureCard from './AdventureCard'
import TravelMapSection from './TravelMapSection'
import CoverFlowCarousel from './CoverFlowCarousel'

type SortOrder = 'latest' | 'oldest'

export default function AdventuresJournal() {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [selectedYear, setSelectedYear] = useState<string>('All')
  const [sortOrder, setSortOrder] = useState<SortOrder>('latest')

  const sortedAdventures = useMemo(() => getSortedAdventures(), [])
  const stats = useMemo(() => getAdventureStats(), [])
  const allPhotos = useMemo(() => getAllArchivePhotos(), [])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(sortedAdventures.map((a) => a.category)))],
    [sortedAdventures]
  )

  const years = useMemo(
    () =>
      [
        'All',
        ...Array.from(new Set(sortedAdventures.map((a) => a.date.slice(0, 4)))).sort(
          (a, b) => Number(b) - Number(a)
        ),
      ],
    [sortedAdventures]
  )

  const filteredAndSortedAdventures = useMemo(() => {
    const filtered = sortedAdventures.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory
      const matchesYear =
        selectedYear === 'All' || item.date.startsWith(selectedYear)
      return matchesCategory && matchesYear
    })

    return [...filtered].sort((a, b) => {
      const timeA = new Date(a.date).getTime()
      const timeB = new Date(b.date).getTime()
      return sortOrder === 'latest' ? timeB - timeA : timeA - timeB
    })
  }, [sortedAdventures, activeCategory, selectedYear, sortOrder])

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Editorial Hero + Stats */}
        <section className="space-y-6 sm:space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-semibold mb-4">
              <Compass className="w-3.5 h-3.5" />
              <span>Personal Travel &amp; Hiking Archive</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-stone-900 mb-4">
              Trails, Roads &amp; Moments
            </h1>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              A personal field log of hikes, highland train journeys, camp mornings, and
              photographs across Sri Lanka — built to grow over the years.
            </p>
          </div>

          {/* 4 Minimal Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">
                <span>Hiking Distance</span>
                <Route className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              </div>
              <div className="text-xl sm:text-3xl font-bold text-stone-900">
                {stats.totalHikingDistanceKm} km
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 mt-1">
                {stats.totalDistanceKm} km total logged
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">
                <span>Places Visited</span>
                <MapPin className="w-4 h-4 text-sky-700 flex-shrink-0" />
              </div>
              <div className="text-xl sm:text-3xl font-bold text-stone-900">
                {stats.placesVisited}
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 mt-1">
                Across {stats.districtsVisited} districts
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">
                <span>Hiking Trails</span>
                <Mountain className="w-4 h-4 text-amber-700 flex-shrink-0" />
              </div>
              <div className="text-xl sm:text-3xl font-bold text-stone-900">
                {stats.hikingTrailsCount}
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 mt-1">
                {stats.totalTrips} total trips recorded
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-wider text-stone-500 font-semibold mb-2">
                <span>Photos Captured</span>
                <Camera className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              </div>
              <div className="text-xl sm:text-3xl font-bold text-stone-900">
                {stats.photosCaptured}
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 mt-1">Archive frames</p>
            </div>
          </div>
        </section>

        {/* 3D Coverflow Highlights Deck */}
        <section className="bg-gradient-to-b from-sky-50/80 to-white rounded-2xl sm:rounded-3xl border border-sky-100 p-4 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-700 font-semibold">
                Highlight Deck
              </span>
              <h2 className="text-lg sm:text-2xl font-bold text-stone-900">
                Featured Captures
              </h2>
            </div>
            <span className="text-xs text-stone-500">
              Auto-sliding · Swipe or tap center card to open trip
            </span>
          </div>

          <CoverFlowCarousel photos={allPhotos} />
        </section>

        {/* Journal Entries Grid */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
                Travel &amp; Trail Entries
              </h2>
              <p className="text-sm text-stone-500 mt-1">
                Filter by category or year, and sort by latest or oldest
              </p>
            </div>

            {/* Category + Year + Latest/Oldest Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold transition-all duration-200 ${
                        active
                          ? 'bg-emerald-800 text-white shadow-sm'
                          : 'bg-white text-stone-600 border border-stone-200 hover:border-emerald-700/40 hover:text-emerald-800'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter by year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="px-3 py-2 min-h-[38px] rounded-full bg-white text-stone-700 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year === 'All' ? 'All Years' : year}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort adventures"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                  className="px-3 py-2 min-h-[38px] rounded-full bg-white text-stone-700 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
                >
                  <option value="latest">Latest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>
          </div>

          {filteredAndSortedAdventures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredAndSortedAdventures.map((entry) => (
                <AdventureCard key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center">
              <p className="text-sm text-stone-600 mb-3">
                No adventures match the selected category and year.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All')
                  setSelectedYear('All')
                }}
                className="px-4 py-2 rounded-full bg-emerald-800 text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Interactive Travel Map */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
              Where I’ve Been
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              Toggle categories with the checkboxes to display pins and routes on the map
            </p>
          </div>
          <TravelMapSection entries={sortedAdventures} />
        </section>
      </div>
    </div>
  )
}
