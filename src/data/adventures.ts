export type TripStatus = 'Completed' | 'Planned'
export type TripCategory = 'Hiking' | 'Road Trip' | 'Camping' | 'Nature' | 'Heritage'
export type DifficultyLevel = 'Easy' | 'Moderate' | 'Hard'
export type TransportMode = 'Train' | 'Bus' | 'Walking' | 'Car' | 'Bike'

export interface AdventurePhoto {
  /** Path relative to /public, e.g. '/adventures/ohiya-ridge.jpg' */
  src: string
  caption: string
  location?: string
  yearBadge?: string
  featured?: boolean
  entryId?: string
}

export interface LatLng {
  lat: number
  lng: number
}

export interface AdventureEntry {
  /** Used as URL slug: /adventures/[id] */
  id: string
  title: string
  status: TripStatus
  category: TripCategory
  country: string
  province: string
  district: string
  location: string
  /** ISO YYYY-MM-DD for sorting newest first */
  date: string
  dateLabel: string
  distanceKm: number
  duration: string
  elevationM?: number
  difficulty: DifficultyLevel
  transport: TransportMode[]
  gpxFile?: string
  coordinates: LatLng
  /** Sample GPS track waypoints rendered on the Travel Map */
  routeTrack?: LatLng[]
  summary: string
  story: string[]
  highlights: string[]
  cover: string
  photos: AdventurePhoto[]
}

/**
 * Static Travel & Hiking Archive (5–10 year personal log).
 * Replace sample SVG images with real photos inside `public/adventures/`
 * and append new entries anytime — stats, map pins, districts, trails,
 * and individual `/adventures/[id]` pages update automatically.
 */
export const adventures: AdventureEntry[] = [
  {
    id: 'ohiya-to-idalgashinna',
    title: 'Ohiya to Idalgashinna',
    status: 'Completed',
    category: 'Hiking',
    country: 'Sri Lanka',
    province: 'Uva Province',
    district: 'Badulla',
    location: 'Ohiya, Sri Lanka',
    date: '2026-02-14',
    dateLabel: 'Feb 14, 2026',
    distanceKm: 13.5,
    duration: '4h 45m',
    elevationM: 1774,
    difficulty: 'Moderate',
    transport: ['Train', 'Walking'],
    gpxFile: '/gpx/ohiya-to-idalgashinna.gpx',
    coordinates: { lat: 6.8195, lng: 80.8442 },
    routeTrack: [
      { lat: 6.8195, lng: 80.8442 },
      { lat: 6.808, lng: 80.861 },
      { lat: 6.794, lng: 80.878 },
      { lat: 6.7832, lng: 80.8965 },
    ],
    summary:
      'Classic up-country rail-and-ridge walk along the mist-wrapped mountain tracks, pine ridges, and sweeping southern plains from Ohiya to Idalgashinna.',
    story: [
      'Arrived at Ohiya station on the early morning hill-country train with crisp mountain air and thin layers of mist drifting across the platform.',
      'Following the ridge line toward Idalgashinna offered panoramic drops on both sides — tea valleys to the north and cloud-filled escarpments stretching south toward Hambantota.',
      'Reaching Idalgashinna station just before the afternoon train felt earned: dusty boots, windburned cheeks, and a notebook full of trail timings.',
    ],
    highlights: [
      'Up-country train ride into Ohiya station',
      '13.5 km ridge walk overlooking southern valleys',
      'Passing mountain tunnels and pine ridgelines',
    ],
    cover: '/adventures/ohiya-ridge.svg',
    photos: [
      {
        src: '/adventures/ohiya-ridge.svg',
        caption: 'Sunrise breaking above the Ohiya-Idalgashinna ridgeline trail',
        location: 'Ohiya Ridge, Badulla',
        yearBadge: '2K26',
        featured: true,
      },
      {
        src: '/adventures/ohiya-rail.svg',
        caption: 'Misty hill-country railway tracks curving toward Idalgashinna',
        location: 'Idalgashinna Approach',
        yearBadge: '2K26',
        featured: true,
      },
    ],
  },
  {
    id: 'knuckles-cloud-forest',
    title: 'Knuckles Five Peaks Ridge',
    status: 'Completed',
    category: 'Hiking',
    country: 'Sri Lanka',
    province: 'Central Province',
    district: 'Matale',
    location: 'Knuckles Range, Sri Lanka',
    date: '2025-11-22',
    dateLabel: 'Nov 22, 2025',
    distanceKm: 15.2,
    duration: '6h 30m',
    elevationM: 1863,
    difficulty: 'Hard',
    transport: ['Bus', 'Walking'],
    gpxFile: '/gpx/knuckles-five-peaks.gpx',
    coordinates: { lat: 7.4586, lng: 80.7801 },
    routeTrack: [
      { lat: 7.442, lng: 80.761 },
      { lat: 7.451, lng: 80.772 },
      { lat: 7.4586, lng: 80.7801 },
      { lat: 7.469, lng: 80.791 },
    ],
    summary:
      'Steep montane forest climbs, sudden rain squalls, and an unforgettable break in the cloud cover over the Knuckles conservation range.',
    story: [
      'Started before dawn under headlamps as cool mountain fog wrapped around the mossy trees. The first two hours were steady elevation gain over slick roots and stone steps.',
      'At the ridge, winds pushed the mist aside for fifteen clear minutes — revealing jagged emerald valleys stretching across Matale and Kandy.',
    ],
    highlights: [
      'Pre-dawn cloud forest ascent',
      'Views across all five Knuckles peaks',
      'Leeches, cold streams, and hot base-camp tea',
    ],
    cover: '/adventures/knuckles-mist.svg',
    photos: [
      {
        src: '/adventures/knuckles-mist.svg',
        caption: 'Clouds lifting over the Knuckles montane peaks after dawn',
        location: 'Knuckles Range, Matale',
        yearBadge: '2K25',
        featured: true,
      },
    ],
  },
  {
    id: 'ella-rock-highlands',
    title: 'Ella Rock & Tea Trails',
    status: 'Completed',
    category: 'Road Trip',
    country: 'Sri Lanka',
    province: 'Uva Province',
    district: 'Badulla',
    location: 'Ella, Sri Lanka',
    date: '2025-08-10',
    dateLabel: 'Aug 10, 2025',
    distanceKm: 8.4,
    duration: '3h 20m',
    elevationM: 1041,
    difficulty: 'Moderate',
    transport: ['Train', 'Walking'],
    coordinates: { lat: 6.8667, lng: 81.0466 },
    routeTrack: [
      { lat: 6.8667, lng: 81.0466 },
      { lat: 6.859, lng: 81.049 },
      { lat: 6.8515, lng: 81.0528 },
    ],
    summary:
      'Early train-track walk through misty tea gardens leading up to the sheer cliff edge of Ella Rock at golden hour.',
    story: [
      'Followed the railway sleepers out of Ella town while mist still clung to the eucalyptus groves and tea bushes.',
      'The final rocky scramble opened up to a wide cliff ledge looking straight across Ella Gap and Little Adam’s Peak.',
    ],
    highlights: [
      'Sunrise cliff view over Ella Gap',
      'Walk through working tea estates',
      'Nine Arch Bridge stop on the return',
    ],
    cover: '/adventures/ella-rock.svg',
    photos: [
      {
        src: '/adventures/ella-rock.svg',
        caption: 'Golden light spilling across Ella Gap from the cliff summit',
        location: 'Ella Rock, Badulla',
        yearBadge: '2K25',
        featured: true,
      },
    ],
  },
  {
    id: 'horton-plains-camp',
    title: 'Horton Plains Dawn Loop',
    status: 'Completed',
    category: 'Camping',
    country: 'Sri Lanka',
    province: 'Central Province',
    district: 'Nuwara Eliya',
    location: 'Horton Plains, Sri Lanka',
    date: '2025-04-19',
    dateLabel: 'Apr 19, 2025',
    distanceKm: 9.5,
    duration: '3h 45m',
    elevationM: 2100,
    difficulty: 'Easy',
    transport: ['Car', 'Walking'],
    coordinates: { lat: 6.8096, lng: 80.8023 },
    routeTrack: [
      { lat: 6.8096, lng: 80.8023 },
      { lat: 6.798, lng: 80.794 },
      { lat: 6.782, lng: 80.806 },
      { lat: 6.8096, lng: 80.8023 },
    ],
    summary:
      'Highland camp under clear Milky Way skies followed by a crisp morning loop past Baker’s Falls and World’s End.',
    story: [
      'Night temperatures dropped sharply, making hot coffee beside the tent unforgettable as stars filled the highland sky.',
      'Reaching World’s End before 8:00 AM gave a clean 800-meter vertical view before the valley clouds rose.',
    ],
    highlights: [
      'Clear highland stargazing camp',
      '9.5 km grassland & cloud-forest loop',
      'World’s End escarpment before the mist',
    ],
    cover: '/adventures/horton-dawn.svg',
    photos: [
      {
        src: '/adventures/horton-dawn.svg',
        caption: 'Starry highland camp before the dawn walk across Horton Plains',
        location: 'Horton Plains, Nuwara Eliya',
        yearBadge: '2K25',
        featured: true,
      },
    ],
  },
  {
    id: 'sinharaja-rainforest-trek',
    title: 'Sinharaja Canopy Trail',
    status: 'Completed',
    category: 'Nature',
    country: 'Sri Lanka',
    province: 'Sabaragamuwa Province',
    district: 'Ratnapura',
    location: 'Sinharaja Forest, Sri Lanka',
    date: '2024-12-08',
    dateLabel: 'Dec 08, 2024',
    distanceKm: 11.0,
    duration: '4h 15m',
    elevationM: 680,
    difficulty: 'Moderate',
    transport: ['Bus', 'Walking'],
    coordinates: { lat: 6.4056, lng: 80.4601 },
    routeTrack: [
      { lat: 6.418, lng: 80.445 },
      { lat: 6.4056, lng: 80.4601 },
      { lat: 6.394, lng: 80.474 },
    ],
    summary:
      'Deep lowland rainforest trek beneath towering dipterocarp trees, crystal streams, and endemic bird flocks.',
    story: [
      'Shafts of morning sunlight cut straight through the dense green canopy while cicadas and mixed bird flocks echoed overhead.',
      'Crossing clear forest streams and spotting endemic lizards made the humid climb fly by.',
    ],
    highlights: [
      'Primary UNESCO rainforest canopy',
      'Clear cold-water forest streams',
      'Endemic wildlife and bird calls',
    ],
    cover: '/adventures/sinharaja-canopy.svg',
    photos: [
      {
        src: '/adventures/sinharaja-canopy.svg',
        caption: 'Morning sunbeams piercing the thick Sinharaja rainforest canopy',
        location: 'Sinharaja, Ratnapura',
        yearBadge: '2K24',
        featured: true,
      },
    ],
  },
  {
    id: 'galle-fort-coastal-walk',
    title: 'Galle Fort Sunset Ramparts',
    status: 'Completed',
    category: 'Heritage',
    country: 'Sri Lanka',
    province: 'Southern Province',
    district: 'Galle',
    location: 'Galle Fort, Sri Lanka',
    date: '2024-09-15',
    dateLabel: 'Sep 15, 2024',
    distanceKm: 4.2,
    duration: '2h 00m',
    elevationM: 18,
    difficulty: 'Easy',
    transport: ['Train', 'Walking'],
    coordinates: { lat: 6.0267, lng: 80.217 },
    summary:
      'Coastal train ride south, cobbled streets inside Dutch-era ramparts, and ocean spray around Flag Rock at dusk.',
    story: [
      'Took the coastal railway hugging the Indian Ocean all the way down to Galle.',
      'Walked the entire perimeter along the stone fort walls as the lighthouse switched on against an amber sky.',
    ],
    highlights: [
      'Coastal railway journey beside the ocean',
      'Full loop around Galle Fort ramparts',
      'Sunset by the lighthouse and Flag Rock',
    ],
    cover: '/adventures/galle-coast.svg',
    photos: [
      {
        src: '/adventures/galle-coast.svg',
        caption: 'Dusk along the Galle Fort lighthouse and southern ocean wall',
        location: 'Galle Fort, Galle',
        yearBadge: '2K24',
        featured: true,
      },
    ],
  },
  {
    id: 'sigiriya-pidurangala-dusk',
    title: 'Pidurangala Rock & Lion Rock View',
    status: 'Completed',
    category: 'Heritage',
    country: 'Sri Lanka',
    province: 'Central Province',
    district: 'Matale',
    location: 'Sigiriya, Sri Lanka',
    date: '2024-06-02',
    dateLabel: 'Jun 02, 2024',
    distanceKm: 3.6,
    duration: '1h 50m',
    elevationM: 349,
    difficulty: 'Easy',
    transport: ['Bike', 'Walking'],
    coordinates: { lat: 7.9665, lng: 80.7618 },
    summary:
      'Quick boulder scramble up Pidurangala to catch twilight colors behind Sigiriya Rock rising from the dry-zone jungle.',
    story: [
      'Rode across quiet village tank roads in the late afternoon before climbing past the ancient reclining Buddha and rock boulders.',
      'Watching the dry-zone forest turn deep emerald as dusk settled behind Sigiriya was unforgettable.',
    ],
    highlights: [
      'Boulder scramble to the open summit slab',
      'Direct silhouette view of Sigiriya Rock',
      'Quiet village lake roads by bike',
    ],
    cover: '/adventures/sigiriya-sunset.svg',
    photos: [
      {
        src: '/adventures/sigiriya-sunset.svg',
        caption: 'Twilight glow rising behind the ancient Sigiriya monolith',
        location: 'Pidurangala, Matale',
        yearBadge: '2K24',
        featured: true,
      },
    ],
  },
]

export function getSortedAdventures(): AdventureEntry[] {
  return [...adventures].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getAdventureById(id: string): AdventureEntry | undefined {
  return adventures.find((item) => item.id === id)
}

export function getAdventureStats() {
  const hikingEntries = adventures.filter((item) => item.category === 'Hiking')
  const totalHikingDistanceKm = hikingEntries.reduce(
    (sum, item) => sum + item.distanceKm,
    0
  )
  const totalDistanceKm = adventures.reduce((sum, item) => sum + item.distanceKm, 0)
  const placesVisited = new Set(adventures.map((item) => item.location)).size
  const districtsVisited = new Set(adventures.map((item) => item.district)).size
  const photosCaptured = adventures.reduce(
    (sum, item) => sum + item.photos.length,
    0
  )

  return {
    totalTrips: adventures.length,
    hikingTrailsCount: hikingEntries.length,
    totalHikingDistanceKm: Number(totalHikingDistanceKm.toFixed(1)),
    totalDistanceKm: Number(totalDistanceKm.toFixed(1)),
    placesVisited,
    districtsVisited,
    photosCaptured,
  }
}

export function getAllArchivePhotos(): AdventurePhoto[] {
  return getSortedAdventures().flatMap((entry) =>
    entry.photos.map((photo) => ({
      ...photo,
      location: photo.location || entry.location,
      yearBadge: photo.yearBadge || `2K${entry.date.slice(2, 4)}`,
      entryId: entry.id,
    }))
  )
}
