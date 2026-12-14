'use client'

import { useEffect, useState } from 'react'
import { getImageMeta, getSiteId } from '@schleegleixner/react-statamic-api'
import Spinner from '@/components/Elements/Spinner'
import { cx } from 'class-variance-authority'

export default function ContentImage({
  src,
  site_id,
  alt = null,
  width = 1920,
  height = null,
  className = '',
  loading = 'lazy',
  sizes = [480, 768, 1024, 1440, 1920, 2560],
  default_breakpoints = '(max-width: 480px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 80vw, (max-width: 1440px) 70vw, (max-width: 1920px) 60vw, 1920px',
}: {
  src: string
  alt?: string | null
  site_id?: string
  width?: number | null
  height?: number | null
  className?: string
  loading?: 'lazy' | 'eager'
  sizes?: number[]
  default_breakpoints?: string
}) {
  const active_site_id = site_id || getSiteId() || 'default'
  const [has_error, setHasError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [meta, setMeta] = useState<
    Awaited<ReturnType<typeof getImageMeta>> | null | false
  >(null)
  const is_external = src.startsWith('http')

  useEffect(() => {
    // external images are used as they are, no meta data needed
    if (is_external) {
      return
    }

    const fetchMeta = async () => {
      const file_name = src.split('/').pop() || src
      try {
        const result = await getImageMeta(file_name, active_site_id)
        setMeta(result || false)
      } catch {
        setMeta(false)
      }
    }

    fetchMeta()
  }, [src, is_external, active_site_id])

  // derive the image sources from the src and the fetched meta data
  const image_meta = is_external ? null : meta
  const breakpoints = is_external ? '100vw' : default_breakpoints
  const aspect_ratio: string | number = image_meta
    ? image_meta.width / image_meta.height
    : 'auto'

  let file_path: string | null = null
  let src_set: string | undefined = undefined

  if (is_external) {
    file_path = src
    src_set = src
  } else if (image_meta) {
    const image_width = width || image_meta.width
    const image_height =
      height ||
      Math.round(
        image_width / (typeof aspect_ratio === 'number' ? aspect_ratio : 1),
      )
    const encoded_file_name = encodeURIComponent(image_meta.file_name as string)

    src_set = sizes
      .map(size => `/images/${encoded_file_name}?w=${size} ${size}w`)
      .join(', ')
    file_path = `/images/${encoded_file_name}?w=${image_width}&h=${image_height}&site_id=${active_site_id}`
  }

  if (has_error || (meta === false && file_path === null)) {
    return (
      <span className="flex h-full w-full items-center justify-center">
        <span className="rounded border-2 border-secondary p-3 text-center font-bold text-secondary">
          Unbekanntes Bild: {src}
        </span>
      </span>
    )
  }

  if (file_path === null) {
    return (
      <span className="flex h-full w-full items-center justify-center">
        <Spinner />
      </span>
    )
  }

  return (
    <span
      className="relative block h-full w-full"
      style={{ aspectRatio: aspect_ratio }}
    >
      {!loaded && (
        <span className="absolute inset-0 z-10 flex items-center justify-center bg-white/50">
          <Spinner />
        </span>
      )}

      <picture>
        <source sizes={breakpoints} srcSet={src_set} />
        { }
        <img
          alt={alt || (image_meta && image_meta.alt) || ''}
          className={cx(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
            className,
          )}
          loading={loading}
          onError={() => setHasError(true)}
          onLoad={() => setLoaded(true)}
          src={file_path}
        />
      </picture>

      {image_meta && image_meta.copyright && loaded && (
        <span className="absolute bottom-0 right-0 z-20 bg-primary px-2 py-1 text-xs text-white">
          © {image_meta.copyright}
        </span>
      )}
    </span>
  )
}
