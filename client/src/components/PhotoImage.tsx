import { useEffect, useRef, useState } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
  /** Enable the image-tile hover zoom (scale 1.04 + brightness .94), driven by a `group` parent. */
  zoom?: boolean
  sizes?: string
}

/**
 * Image with a neutral placeholder (matches the reference's grey lazy-load state) that
 * fades in on load. `zoom` reproduces the reference's gallery hover: scale(1.04) + brightness(.94).
 */
export function PhotoImage({ src, alt, className = '', zoom = false, sizes }: Props) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    // Local/cached images can finish loading before this effect (or the onLoad listener)
    // attaches, so `load` never fires — check `.complete` directly as a fallback.
    setLoaded(false)
    const el = imgRef.current
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true)
  }, [src])

  return (
    <div className={`relative overflow-hidden bg-grey300 ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={[
          'h-full w-full object-cover ease-abnb',
          'transition-[scale,filter,opacity] duration-[250ms]',
          loaded ? 'opacity-100' : 'opacity-0',
          zoom ? 'group-hover:scale-[1.04] group-hover:brightness-[.94] group-active:scale-[.99]' : '',
        ].join(' ')}
        draggable={false}
      />
    </div>
  )
}
