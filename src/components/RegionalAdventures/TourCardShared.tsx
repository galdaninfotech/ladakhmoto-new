'use client'
import React, { useEffect, useState } from 'react'
import type { BikingAdventure } from '@/payload-types'
import Link from 'next/link'
import Image from 'next/image'

import TourIcons from '@/components/TourIcons'
import { formatImageUrl } from '@/utilities/formatImageUrl'

const getCategoryStyle = (slug?: string | null): { bg: string; text: string } => {
  switch (slug) {
    case 'bike-tour':
      return { bg: 'bg-amber-500', text: 'text-white' }
    case 'holiday-packages':
      return { bg: 'bg-emerald-600', text: 'text-white' }
    case 'extreme':
      return { bg: 'bg-rose-600', text: 'text-white' }
    case 'group-tour':
      return { bg: 'bg-cyan-600', text: 'text-white' }
    case 'off-road-expeditions':
      return { bg: 'bg-orange-600', text: 'text-white' }
    case 'trekking-hiking':
      return { bg: 'bg-teal-600', text: 'text-white' }
    case 'cultural-sightseeing':
      return { bg: 'bg-indigo-600', text: 'text-white' }
    case 'spiti-valley':
      return { bg: 'bg-purple-600', text: 'text-white' }
    case 'leh-ladakh':
      return { bg: 'bg-sky-600', text: 'text-white' }
    default:
      return { bg: 'bg-accent', text: 'text-accent-on' }
  }
}

export const formatCost = (cost?: string | number | null): string => {
  if (!cost) return ''
  const val = typeof cost === 'string' ? parseFloat(cost) : cost
  return isNaN(val) ? String(cost) : `$ ${val.toLocaleString()}`
}

export const calculateDiscount = (min?: string | number | null, cutout?: string | number | null): number => {
  const minVal = typeof min === 'string' ? parseFloat(min) : min
  const cutoutVal = typeof cutout === 'string' ? parseFloat(cutout) : cutout
  if (!minVal || !cutoutVal || cutoutVal <= minVal) return 0
  return Math.round(((cutoutVal - minVal) / cutoutVal) * 100)
}

export const formatTourDuration = (duration: string): string => {
  if (!duration) return ''
  const match = duration.match(/\/(\d+)D$/)
  if (match && match[1]) {
    const days = parseInt(match[1], 10)
    return `${days} Days`
  }
  return duration
}

export const extractPlainText = (lexicalData: unknown): string => {
  if (!lexicalData || typeof lexicalData !== 'object') return ''
  const textNodes: string[] = []
  const traverse = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    const record = node as { text?: unknown; children?: unknown[] }
    if (typeof record.text === 'string') textNodes.push(record.text)
    if (Array.isArray(record.children)) record.children.forEach(traverse)
  }
  const root = (lexicalData as { root?: unknown }).root ?? lexicalData
  traverse(root)
  return textNodes.join(' ').trim()
}

const getMediaUrl = (media: unknown): string | null =>
  typeof media === 'object' && media !== null && 'url' in media && typeof media.url === 'string'
    ? media.url
    : null

export const TourImageSection: React.FC<{
  tour: Partial<BikingAdventure>
  sizes: string
  priority?: boolean
  className?: string
}> = ({ tour, sizes, priority = false, className = 'h-64 w-full' }) => {
  const primaryImageUrl =
    getMediaUrl(tour.homeImage) || (tour.slug ? `/api/media/file/${tour.slug}-home.webp` : null)
  const fallbackImageUrl = getMediaUrl(tour.heroImage) || getMediaUrl(tour.meta?.image)
  const primarySrc = formatImageUrl(primaryImageUrl) || ''
  const fallbackSrc = formatImageUrl(fallbackImageUrl) || '/images/placeholder.jpg'

  const [src, setSrc] = useState(primarySrc || fallbackSrc)

  useEffect(() => {
    setSrc(primarySrc || fallbackSrc)
  }, [primarySrc, fallbackSrc])

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <Image
        src={src}
        alt={tour.title ? tour.title : ''}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-90"
        onError={() => {
          if (fallbackSrc && src !== fallbackSrc) {
            setSrc(fallbackSrc)
          }
        }}
      />

      {tour.categories && tour.categories.length > 0 && (
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
          {tour.categories.map((category) => {
            if (category && typeof category === 'object') {
              const style = getCategoryStyle(category.slug)
              return (
                <div
                  key={category.id}
                  className={`${style.bg} ${style.text} font-oswald text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-[2px] shadow-md`}
                >
                  {category.title}
                </div>
              )
            }
            return null
          })}
        </div>
      )}

      <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black via-black/40 to-transparent p-4 pt-12 text-white z-10 flex items-end justify-between pointer-events-none">
        <div className="flex flex-col gap-0.5">
          <span className="font-oswald text-[11px] uppercase tracking-[0.15em] font-semibold">
            {tour.duration ? formatTourDuration(tour.duration) : 'Duration unavailable'}
          </span>
        </div>
        <span className="font-oswald text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-[2px] shadow-md">
          {tour.startEndCity}
        </span>
      </div>
    </div>
  )
}

export const TourPriceAndActions: React.FC<{
  tour: Partial<BikingAdventure>
  horizontal?: boolean
}> = ({ tour, horizontal = false }) => {
  return (
    <div
      className={
        horizontal
          ? 'mt-auto pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-border/40'
          : 'mt-auto flex flex-col'
      }
    >
      <div className={horizontal ? 'flex flex-col' : 'flex justify-between items-center my-1 text-xs'}>
        <span
          className={
            horizontal
              ? 'text-[10px] uppercase tracking-wider text-muted-foreground font-sans'
              : 'text-muted-foreground font-sans tracking-wide'
          }
        >
          Trip Price
        </span>
        <div className={horizontal ? 'flex items-baseline gap-2 mt-0.5' : 'text-right flex items-center justify-end'}>
          {tour.cutOutCost && (
            <span
              className={`line-through text-muted-foreground font-sans ${horizontal ? 'text-xs' : 'mr-2 text-[11px]'}`}
            >
              {formatCost(tour.cutOutCost)}
            </span>
          )}

          <span
            className={`text-primary font-oswald font-bold tracking-wide ${horizontal ? 'text-lg md:text-xl' : 'text-sm'}`}
          >
            {formatCost(tour.minCost)}
            <span className="font-sans text-[10px] text-muted-foreground font-normal ml-1">/ pp</span>
          </span>
        </div>
      </div>

      <div className={horizontal ? 'flex gap-3 sm:min-w-[280px]' : 'flex gap-3 mt-4'}>
        <Link
          href={`/downloads/bike-tours/${tour.slug}.pdf`}
          aria-label={tour.title ? `View PDF for ${tour.title}` : 'View PDF'}
          className="flex-1 border border-accent bg-transparent font-oswald text-[10px] text-foreground uppercase font-bold text-center py-2.5 px-4 rounded-[2px] hover:bg-accent hover:text-black transition-all duration-300 cursor-pointer tracking-widest"
        >
          View PDF
        </Link>
        <Link
          href={`/bike-tours/${tour.slug}`}
          aria-label={tour.title ? `Explore ${tour.title}` : 'Explore Ride'}
          className="flex-1 bg-primary font-oswald text-[10px] text-primary-foreground uppercase font-bold text-center py-2.5 px-4 rounded-[2px] hover:opacity-90 hover:shadow-md transition-all duration-300 cursor-pointer tracking-widest"
        >
          Explore Ride
        </Link>
      </div>
    </div>
  )
}

export const VerticalTourCard: React.FC<{
  tour: Partial<BikingAdventure>
  sizes: string
  priority?: boolean
  imageClassName?: string
}> = ({ tour, sizes, priority = false, imageClassName = 'h-64 w-full' }) => {
  const savings = calculateDiscount(tour.minCost, tour.cutOutCost)

  return (
    <div className="p-1.5 group relative flex flex-col h-full w-full bg-card border border-border/60 rounded-[2px] hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 overflow-hidden">
      <TourImageSection tour={tour} sizes={sizes} priority={priority} className={imageClassName} />

      <div className="p-3 flex flex-col flex-1 gap-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-oswald text-base font-bold tracking-wide text-foreground uppercase group-hover:text-primary transition-colors duration-300 line-clamp-1">
            {tour.title}
          </h3>

          {savings > 0 && (
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider shrink-0">
              Save {savings}%
            </div>
          )}
        </div>

        <div className="py-2 border-y border-border/50">
          <TourIcons
            isOverview={true}
            highestPeak={tour.highestPeak}
            distance={tour.distance}
            duration={tour.duration}
            accommodation={tour.accommodation}
            meal={tour.meal}
          />
        </div>

        <TourPriceAndActions tour={tour} />
      </div>
    </div>
  )
}
