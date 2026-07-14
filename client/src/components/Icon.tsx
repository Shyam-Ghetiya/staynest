// Inlines the real Airbnb SVG icons (client/src/icons/icon-N.svg) so they inherit
// `currentColor` for theming. Raw SVG source is bundled at build time via import.meta.glob.
const raws = import.meta.glob('../icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

const bySlug: Record<string, string> = {}
for (const p in raws) {
  const m = p.match(/(icon-\d+)\.svg$/)
  if (m) bySlug[m[1]] = raws[p]
}

interface Props {
  id: string
  size?: number
  className?: string
  title?: string
  /** 'box' → square, fills a size×size span (line/square icons). 'auto' → keep intrinsic aspect (wordmark logo). */
  fit?: 'box' | 'auto'
}

export function Icon({ id, size = 24, className = '', title, fit = 'box' }: Props) {
  const svg = bySlug[id]
  if (!svg) return null

  if (fit === 'auto') {
    // Size by height, preserve intrinsic width (for the wordmark logo + laurels).
    return (
      <span
        aria-hidden={title ? undefined : true}
        aria-label={title}
        role={title ? 'img' : undefined}
        style={{ height: size }}
        className={`inline-flex [&_svg]:block [&_svg]:h-full [&_svg]:w-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    )
  }

  return (
    <span
      aria-hidden={title ? undefined : true}
      aria-label={title}
      role={title ? 'img' : undefined}
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center [&_svg]:block [&_svg]:h-full [&_svg]:w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

/** Semantic name → icon file. Identified from the reference's icon set. */
export const IC = {
  logo: 'icon-1',
  globe: 'icon-2',
  menu: 'icon-3',
  share: 'icon-4',
  heart: 'icon-5',
  grid: 'icon-6',
  laurel: 'icon-7',
  star: 'icon-8',
  outdoor: 'icon-9',
  cool: 'icon-10',
  selfCheckin: 'icon-11',
  chevronLeft: 'icon-23',
  chevronDown: 'icon-25',
  kitchen: 'icon-13',
  wifi: 'icon-14',
  workspace: 'icon-15',
  parking: 'icon-16',
  pool: 'icon-17',
  hotTub: 'icon-18',
  pets: 'icon-19',
  camera: 'icon-20',
  coAlarm: 'icon-21',
  smokeAlarm: 'icon-22',
  cleanliness: 'icon-27',
  accuracy: 'icon-28',
  key: 'icon-29',
  communication: 'icon-30',
  location: 'icon-31',
  value: 'icon-32',
  search: 'icon-33',
  home: 'icon-36',
  balloon: 'icon-37',
  gradCap: 'icon-38',
  shield: 'icon-39',
  calendarX: 'icon-40',
  close: 'icon-42',
  door: 'icon-68',
  gym: 'icon-71',
  calendar: 'icon-72',
  hairdryer: 'icon-45',
  toiletryBottle: 'icon-47',
  sink: 'icon-48',
  sprayBottle: 'icon-49',
  washer: 'icon-50',
  hanger: 'icon-51',
  bedLinen: 'icon-52',
  blinds: 'icon-53',
  iron: 'icon-54',
  wardrobe: 'icon-55',
  cot: 'icon-56',
  tv: 'icon-57',
  airConditioning: 'icon-58',
  fridge: 'icon-59',
  microwave: 'icon-60',
  cutlery: 'icon-61',
  kettle: 'icon-62',
  coffeeMaker: 'icon-63',
  wineGlass: 'icon-64',
  toaster: 'icon-65',
  blender: 'icon-66',
  cooker: 'icon-67',
  patioFlower: 'icon-69',
  outdoorDining: 'icon-70',
} as const
