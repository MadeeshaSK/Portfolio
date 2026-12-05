import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TripDetailView from '@/components/adventures/TripDetailView'
import { adventures, getAdventureById } from '@/data/adventures'

export function generateStaticParams() {
  return adventures.map((entry) => ({ slug: entry.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = getAdventureById(slug)

  if (!entry) {
    return {
      title: 'Trip Not Found | Field & Travel Log',
    }
  }

  return {
    title: `${entry.title} | Field & Travel Log`,
    description: entry.summary,
  }
}

export default async function AdventureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const entry = getAdventureById(slug)

  if (!entry) {
    notFound()
  }

  return <TripDetailView entry={entry} />
}
