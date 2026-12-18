'use client'
import React, { useEffect, useRef, useState } from 'react'
import type { BikingAdventure } from '@/payload-types'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { VerticalTourCard } from './TourCardShared'

/**
 * Responsive 3-column carousel layout when 3 or more tours are available.
 */
export const CarouselTourLayout: React.FC<{ tours: Partial<BikingAdventure>[] }> = ({ tours }) => {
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
    <div
      data-layout="carousel"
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
          {tours.map((tour, tourIndex) => (
            <div
              key={tour.id || tour.slug || tourIndex}
              style={{ width: `${100 / visibleCount}%` }}
              className="shrink-0 p-2 py-4"
            >
              <VerticalTourCard
                tour={tour}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={tourIndex < 3}
                imageClassName="h-64 w-full"
              />
            </div>
          ))}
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
  )
}
