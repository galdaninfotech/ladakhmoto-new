'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { BikingAdventure } from '@/payload-types'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import TourIcons from '@/components/TourIcons'
import { ExploreLink } from '@/components/ExploreLink'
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

// Use a partial type because the server sometimes returns a selected subset of fields
export const LadakhAdventures: React.FC<{
  bikingAdventureData: Partial<BikingAdventure> | Partial<BikingAdventure>[]
  title?: string | null
  description?: string
  exploreTitle?: string
  exploreUrl?: string
}> = ({ bikingAdventureData, title, description, exploreTitle, exploreUrl }) => {
  const displayTitle = title || 'Ladakh Adventure 2026'
  const displayDescription =
    description ||
    'Explore below the ultimate motorbiking journeys across the high-altitude passes of Ladakh. Browse through our handpicked selection of extreme tours, off-road expeditions, and cultural road trips designed for passionate riders.'
  const displayExploreTitle = exploreTitle || 'Explore All Adventure Rides'
  const displayExploreUrl = exploreUrl || '/bike-tours'
  // normalize to array so callers may pass a single tour or an array
  const tours: Partial<BikingAdventure>[] = Array.isArray(bikingAdventureData)
    ? bikingAdventureData
    : bikingAdventureData
      ? [bikingAdventureData]
      : []

  // Helper to format cost nicely
  const formatCost = (cost?: string | number | null) => {
    if (!cost) return ''
    const val = typeof cost === 'string' ? parseFloat(cost) : cost
    return isNaN(val) ? String(cost) : `$ ${val.toLocaleString()}`
  }

  // Helper to calculate saving percentage
  const calculateDiscount = (min?: string | number | null, cutout?: string | number | null) => {
    const minVal = typeof min === 'string' ? parseFloat(min) : min
    const cutoutVal = typeof cutout === 'string' ? parseFloat(cutout) : cutout
    if (!minVal || !cutoutVal || cutoutVal <= minVal) return 0
    return Math.round(((cutoutVal - minVal) / cutoutVal) * 100)
  }

  const [index, setIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)
  const isPausedRef = useRef(false)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 768) {
        setVisibleCount(1)
      } else if (width < 1024) {
        setVisibleCount(2)
      } else {
        setVisibleCount(3)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.max(0, tours.length - visibleCount)
  const showControls = tours.length > visibleCount

  useEffect(() => {
    if (index > maxIndex) {
      setIndex(maxIndex)
    }
  }, [maxIndex, index])

  useEffect(() => {
    if (!showControls) return

    const timer = setInterval(() => {
      if (isPausedRef.current) return
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 8000)

    return () => clearInterval(timer)
  }, [index, maxIndex, showControls])

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  return (
    <div className="container mx-auto mb-16 mt-24">
      {/* Block Title */}
      <div className="intro flex flex-col items-center justify-center mb-16">
        <h2 className="font-oswald text-xl md:text-2xl uppercase text-foreground tracking-[0.2em] relative pb-3">
          {displayTitle}
          <span className="absolute bottom-2 w-full h-px bg-accent/50" />
        </h2> 
      </div>

      <p className="text-muted-foreground text-xs font-sans font-light tracking-wide mx-auto -mt-12 mb-12">
        {displayDescription}
      </p>

      {/* Carousel Container */}
      <div
        className="relative w-full select-none"
        onMouseEnter={() => {
          isPausedRef.current = true
        }}
        onMouseLeave={() => {
          isPausedRef.current = false
        }}
        onTouchStart={() => {
          isPausedRef.current = true
        }}
        onTouchEnd={() => {
          isPausedRef.current = false
        }}
      >
        {showControls && (
          <div className="flex justify-end items-center space-x-1 -mb-1 px-2">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-8 w-8 items-center justify-center rounded-xs bg-gray-300 backdrop-blur-md transition-all hover:bg-accent hover:scale-105 border border-white/10 cursor-pointer shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6 text-gray-400 hover:text-white pointer-events-none" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-8 w-8 items-center justify-center rounded-xs bg-gray-300 backdrop-blur-md transition-all hover:bg-accent hover:scale-105 border border-white/10 cursor-pointer shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6 text-gray-400 hover:text-white pointer-events-none" />
            </button>
          </div>
        )}

        {/* Carousel Viewport */}
        <div className="overflow-hidden w-full">
          <motion.div
            className={`flex items-stretch ${visibleCount < 3 ? 'cursor-grab active:cursor-grabbing' : ''}`}
            drag={visibleCount < 3 ? 'x' : false}
            dragConstraints={visibleCount < 3 ? { left: 0, right: 0 } : undefined}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (visibleCount < 3) {
                const threshold = 50
                if (info.offset.x < -threshold) {
                  handleNext()
                } else if (info.offset.x > threshold) {
                  handlePrev()
                }
              }
            }}
            animate={{ x: `-${index * (100 / visibleCount)}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          >
            {tours.map((tour, tourIndex) => {
              const imageUrl = `/api/media/file/${tour.slug}-home.webp`
              const normalizedImageUrl = formatImageUrl(imageUrl) || '/images/placeholder.jpg'
              const savings = calculateDiscount(tour.minCost, tour.cutOutCost)

              return (
                <div
                  key={tour.id || tour.slug || tourIndex}
                  style={{ width: `${100 / visibleCount}%` }}
                  className="shrink-0 p-2 py-4"
                >
                  <div className="p-1.5 group relative flex flex-col h-full w-full bg-card border border-border/60 rounded-[2px] hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 overflow-hidden">
                    {/* Card Header Image Area */}
                    <div className="relative h-64 w-full overflow-hidden bg-black">
                      <Image
                        src={normalizedImageUrl}
                        alt={tour.title ? tour.title : ''}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={tourIndex < 3}
                        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 group-hover:opacity-90"
                      />

                {/* Category Pill Badge */}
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

                {/* Duration & Route Banner */}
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

              {/* Card Body Area */}
              <div className="p-3 flex flex-col flex-1 gap-1">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-oswald text-base font-bold tracking-wide text-foreground uppercase group-hover:text-primary transition-colors duration-300 line-clamp-1">
                    {tour.title}
                  </h3>

                  {savings > 0 && (
                    <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      Save {savings}%
                    </div>
                  )}
                </div>

                {/* Tour Key Statistics Grid */}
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

                {/* Cost Info Panel */}
                <div className="flex justify-between items-center my-1 text-xs">
                  <span className="text-muted-foreground font-sans tracking-wide">Trip Price</span>
                  <div className="text-right flex items-center justify-end">
                    {tour.cutOutCost && (
                      <span className="line-through text-muted-foreground mr-2 font-sans text-[11px]">
                        {formatCost(tour.cutOutCost)}
                      </span>
                    )}

                    <span className="text-primary font-oswald text-sm font-bold tracking-wide">
                      {formatCost(tour.minCost)}
                      <span className="font-sans text-[10px] text-muted-foreground font-normal ml-1">
                        / pp
                      </span>
                    </span>
                  </div>
                </div>

                {/* Navigation and Call to Action Links */}
                <div className="flex gap-3 mt-auto pt-4">
                  <Link
                    href={`/downloads/bike-tours/${tour.slug}.pdf`}
                    className="flex-1 border border-accent bg-transparent font-oswald text-[10px] text-foreground uppercase font-bold text-center py-2.5 rounded-[2px] hover:bg-accent hover:text-black transition-all duration-300 cursor-pointer tracking-widest"
                  >
                    View PDF
                  </Link>
                  <Link
                    href={`/bike-tours/${tour.slug}`}
                    className="flex-1 bg-primary font-oswald text-[10px] text-primary-foreground uppercase font-bold text-center py-2.5 rounded-[2px] hover:opacity-90 hover:shadow-md transition-all duration-300 cursor-pointer tracking-widest"
                  >
                    Explore Ride
                  </Link>
                </div>
              </div>
            </div>
          </div>
          )
        })}
          </motion.div>
        </div>

        {showControls && (
          <div className="container px-3 mt-8 flex justify-center space-x-1">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === i ? 'w-6 bg-gray-500' : 'w-2 bg-gray-500/30 hover:bg-gray-500/50'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Explore All Bottom Section */}
      <ExploreLink url={displayExploreUrl} title={displayExploreTitle} />

    </div>
  )
}

const formatTourDuration = (duration: string): string => {
  if (!duration) return ''

  // Extract number before 'D' after slash: /(\d+)D$/
  const match = duration.match(/\/(\d+)D$/)
  if (match && match[1]) {
    const days = parseInt(match[1], 10)
    return `${days} Days`
  }

  return duration // Fallback
}
