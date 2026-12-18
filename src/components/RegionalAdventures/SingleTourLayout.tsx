'use client'
import React from 'react'
import type { BikingAdventure } from '@/payload-types'
import TourIcons from '@/components/TourIcons'

import {
  calculateDiscount,
  extractPlainText,
  TourImageSection,
  TourPriceAndActions,
} from './TourCardShared'

/**
 * Full-width horizontal split card layout when only 1 tour is available.
 */
export const SingleTourLayout: React.FC<{ tour: Partial<BikingAdventure> }> = ({ tour }) => {
  const savings = calculateDiscount(tour.minCost, tour.cutOutCost)
  const summary = tour.meta?.description?.trim() || extractPlainText(tour.description)

  return (
    <div
      data-layout="single"
      className="p-1.5 group relative flex flex-col lg:flex-row w-full bg-card border border-border/60 rounded-[2px] hover:border-accent/40 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 overflow-hidden"
    >
      <TourImageSection
        tour={tour}
        sizes="(max-width: 1024px) 100vw, 52vw"
        priority
        className="w-full lg:w-[52%] h-72 sm:h-80 lg:h-auto lg:min-h-[340px] shrink-0"
      />

      <div className="flex-1 p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex justify-between items-start gap-3">
            <h3 className="font-oswald text-xl md:text-2xl font-bold tracking-wide text-foreground uppercase group-hover:text-primary transition-colors duration-300">
              {tour.title}
            </h3>

            {savings > 0 && (
              <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider shrink-0">
                Save {savings}%
              </div>
            )}
          </div>

          {summary && (
            <p className="text-xs md:text-sm text-muted-foreground font-sans font-light leading-relaxed line-clamp-3">
              {summary}
            </p>
          )}

          <div className="py-3 border-y border-border/50">
            <TourIcons
              isOverview={true}
              highestPeak={tour.highestPeak}
              distance={tour.distance}
              duration={tour.duration}
              accommodation={tour.accommodation}
              meal={tour.meal}
            />
          </div>
        </div>

        <TourPriceAndActions tour={tour} horizontal />
      </div>
    </div>
  )
}
