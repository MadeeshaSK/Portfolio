import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Adventures & Trail Archive | MadeeshaSK',
  description:
    'Personal travel journal, hiking logs, photography, and Sri Lanka route archive.',
}

export default function AdventuresLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 relative z-20 overflow-x-hidden selection:bg-emerald-200 selection:text-stone-900">
      {/* Minimal Standalone Travel Bar — No Portfolio Navbar */}
      <header className="sticky top-0 z-40 bg-[#f6f4ef]/85 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 min-h-[40px] rounded-full bg-white hover:bg-stone-100 border border-stone-300/80 text-xs sm:text-sm font-medium text-stone-800 shadow-sm transition-all duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-700 group-hover:-translate-x-0.5 transition-transform flex-shrink-0" />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            href="/adventures"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-tight text-stone-800 hover:text-emerald-800 transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-emerald-800 text-white flex items-center justify-center flex-shrink-0">
              <Compass className="w-4 h-4" />
            </span>
            <span className="hidden xs:inline sm:inline">Field &amp; Travel Log</span>
          </Link>
        </div>
      </header>

      <main>{children}</main>

      {/* Minimal Travel Footer */}
      <footer className="border-t border-stone-200/90 bg-[#efece4] mt-12 sm:mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 text-center sm:text-left">
          <p>Madeesha’s Personal Travel &amp; Hiking Archive · Sri Lanka</p>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </footer>
    </div>
  )
}
